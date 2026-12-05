// Process supervisor: keeps the telemetry/API server alive. If the server
// crashes, hits a fatal error, or gracefully self-restarts after an attack /
// memory pressure (exit code 42), it is restarted with backoff. State is
// persisted by the server before exit, so restarts are lossless.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENTRY = path.join(__dirname, 'index.mjs');

let child = null;
let restarts = 0;
let stopping = false;
let startedAt = 0;
let stableTimer = null;

function start() {
  startedAt = Date.now();
  child = spawn(process.execPath, [ENTRY], { stdio: 'inherit', env: process.env });
  // If it stays up for 60s, reset the backoff counter.
  clearTimeout(stableTimer);
  stableTimer = setTimeout(() => { restarts = 0; }, 60_000);

  child.on('exit', (code, signal) => {
    clearTimeout(stableTimer);
    if (stopping) {
      process.exit(0);
      return;
    }
    restarts += 1;
    const delay = Math.min(5000, 300 * restarts);
    const reason = code === 42 ? 'self-restart (watchdog)' : `code=${code} signal=${signal}`;
    console.log(`[supervisor] server exited (${reason}); restart #${restarts} in ${delay}ms`);
    setTimeout(start, delay);
  });
}

function stop(sig) {
  if (stopping) return;
  stopping = true;
  console.log(`[supervisor] ${sig} received — shutting down server`);
  if (child) child.kill(sig);
  setTimeout(() => process.exit(0), 6000).unref();
}

process.on('SIGTERM', () => stop('SIGTERM'));
process.on('SIGINT', () => stop('SIGINT'));

console.log('[supervisor] starting telemetry server with auto-recovery');
start();
