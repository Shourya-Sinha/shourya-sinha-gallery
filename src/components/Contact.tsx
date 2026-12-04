import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Alert, Button, CircularProgress, TextField } from '@mui/material';
import { CheckCircle2, Clock3, Github, Linkedin, MapPin, Send, Satellite } from 'lucide-react';
import { SITE, hasLinkedIn } from '@/config';
import ParticleField from './ParticleField';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}
const initial: FormState = { name: '', email: '', subject: '', message: '', website: '' };

type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name (2+ characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length < 3) e.subject = 'Subject needs at least 3 characters.';
  if (f.message.trim().length < 10) e.message = 'Tell me a bit more — 10+ characters.';
  return e;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [clock, setClock] = useState('');
  const subjectRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString('en-IN', { hour12: false, timeZone: SITE.timeZone }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Service cards prefill the subject line
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string | { subject?: string; message?: string }>).detail;
      const subject = typeof detail === 'string' ? `Service inquiry: ${detail}` : detail?.subject ?? '';
      const message = typeof detail === 'object' && detail?.message ? detail.message : undefined;
      setForm((f) => ({ ...f, subject, ...(message ? { message } : {}) }));
      setStatus('idle');
      window.setTimeout(() => subjectRef.current?.focus({ preventScroll: true }), 650);
    };
    window.addEventListener('sh:prefill', onPrefill);
    return () => window.removeEventListener('sh:prefill', onPrefill);
  }, []);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('bad status');
      setStatus('sent');
      setForm(initial);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24">
      <ParticleField density={56} className="opacity-70" />
      <div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-burgundy/30 blur-[130px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            index="07"
            label="COMMUNICATION UPLINK"
            title="Have an idea? Let's build it."
            accent="build it."
            desc="Tell me about your product, platform or problem. Messages land directly in my inbox console on this server."
          />
          <Reveal delay={0.15}>
            <div className="mt-10 space-y-4">
              <div className="glass-soft flex items-center gap-4 rounded-2xl p-4">
                <span className="rounded-xl border border-neon/30 bg-neon/10 p-3 text-neon"><MapPin size={17} /></span>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-mute">BASE OF OPERATIONS</p>
                  <p className="mt-0.5 font-display text-[15px] font-semibold">{SITE.location}</p>
                </div>
              </div>
              <div className="glass-soft flex items-center gap-4 rounded-2xl p-4">
                <span className="rounded-xl border border-neon/30 bg-neon/10 p-3 text-neon"><Clock3 size={17} /></span>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-mute">LOCAL TIME · {SITE.timeZoneLabel}</p>
                  <p className="mt-0.5 font-display text-[15px] font-semibold tabular-nums">{clock}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor
                  className="glass-soft flex items-center gap-2.5 rounded-xl px-5 py-3 font-mono text-[11.5px] uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:shadow-glow"
                >
                  <Github size={15} className="text-neon" /> GitHub
                </a>
                {hasLinkedIn ? (
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor
                    className="glass-soft flex items-center gap-2.5 rounded-xl px-5 py-3 font-mono text-[11.5px] uppercase tracking-wider text-snow transition-all hover:border-neon/60 hover:shadow-glow"
                  >
                    <Linkedin size={15} className="text-neon" /> LinkedIn
                  </a>
                ) : (
                  <span className="glass-soft flex items-center gap-2.5 rounded-xl px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-mute/60" title="Add the confirmed URL in src/config.ts to activate">
                    <Linkedin size={14} /> LinkedIn · pending URL
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-mute/70">
                <Satellite size={13} className="text-neon" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                OPEN FOR FREELANCE & FULL-TIME
              </div>
            </div>
          </Reveal>
        </div>

        {/* Form console */}
        <Reveal delay={0.1}>
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">MESSAGE CONSOLE</span>
              <span className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-neon/80" />
                <span className="h-2 w-2 rounded-full bg-yellow-500/50" />
                <span className="h-2 w-2 rounded-full bg-emerald-500/50" />
              </span>
            </div>

            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                    className="rounded-full border border-emerald-500/40 bg-emerald-500/10 p-5 text-emerald-400"
                    style={{ boxShadow: '0 0 40px rgba(61,220,151,0.25)' }}
                  >
                    <CheckCircle2 size={34} />
                  </motion.span>
                  <h3 className="mt-6 font-display text-2xl font-bold">Message received.</h3>
                  <p className="mt-2 max-w-sm text-[13.5px] text-mute">
                    Your transmission is logged on the server. I'll get back to you soon — usually within a day.
                  </p>
                  <Button variant="outlined" sx={{ mt: 4 }} onClick={() => setStatus('idle')}>
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <TextField label="Name" value={form.name} onChange={set('name')} error={!!errors.name} helperText={errors.name} autoComplete="name" />
                    <TextField label="Email" type="email" value={form.email} onChange={set('email')} error={!!errors.email} helperText={errors.email} autoComplete="email" />
                  </div>
                  <TextField label="Subject" value={form.subject} onChange={set('subject')} error={!!errors.subject} helperText={errors.subject} inputRef={subjectRef} />
                  <TextField label="Message" multiline minRows={5} value={form.message} onChange={set('message')} error={!!errors.message} helperText={errors.message} placeholder="What are we building?" />
                  {/* honeypot — hidden from humans */}
                  <input type="text" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                  {status === 'error' && (
                    <Alert severity="warning">
                      Uplink failed — the telemetry server may be offline. Reach me directly on{' '}
                      <a href={SITE.github} target="_blank" rel="noreferrer" className="font-semibold text-neon underline">GitHub</a>.
                    </Alert>
                  )}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={status === 'sending'}
                    endIcon={status === 'sending' ? <CircularProgress size={15} /> : <Send size={15} />}
                    sx={{ width: '100%', py: 1.6 }}
                  >
                    {status === 'sending' ? 'Transmitting…' : 'Send Message'}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
