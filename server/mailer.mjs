// Contact-form email delivery via SMTP (GoDaddy / Titan Professional Email).
// Credentials come ONLY from environment (.env) — never hard-coded or committed.
// If SMTP is not configured, messages are still saved to disk and the form works.
import nodemailer from 'nodemailer';

const {
  SMTP_HOST = 'smtp.titan.email',
  SMTP_PORT = '465',
  SMTP_SECURE = 'true',
  SMTP_USER = '',
  SMTP_PASS = '',
  CONTACT_TO = 'support@anantainfratechsolutions.com',
  CONTACT_FROM = '',
} = process.env;

export const mailEnabled = Boolean(SMTP_USER && SMTP_PASS);
export const mailTarget = CONTACT_TO;

let transporter = null;
if (mailEnabled) {
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE !== 'false', // 465 = SSL; set SMTP_SECURE=false for 587 STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function sendContactMail({ name, email, subject, message }) {
  if (!transporter) return { sent: false, reason: 'smtp_not_configured' };
  const from = CONTACT_FROM || SMTP_USER;
  const when = new Date().toISOString();
  const text = `New portfolio contact message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nTime: ${when}\n\n${message}`;
  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#08090d;color:#f5f5f7;padding:24px;border-radius:12px">
    <h2 style="color:#ff174f;margin:0 0 16px">New portfolio contact message</h2>
    <table style="border-collapse:collapse;font-size:14px">
      <tr><td style="padding:4px 12px 4px 0;color:#9698a5">Name</td><td>${esc(name)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#9698a5">Email</td><td><a style="color:#ff5c84" href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#9698a5">Subject</td><td>${esc(subject)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#9698a5">Time</td><td>${esc(when)}</td></tr>
    </table>
    <div style="margin-top:16px;padding:16px;background:#12131a;border-left:3px solid #ff174f;border-radius:6px;white-space:pre-wrap;font-size:14px;line-height:1.6">${esc(message)}</div>
    <p style="margin-top:16px;color:#9698a5;font-size:12px">Sent from the portfolio contact form · reply directly to this email to respond to ${esc(name)}.</p>
  </div>`;
  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${from}>`,
      to: CONTACT_TO,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error('[mailer] send failed:', err.message);
    return { sent: false, reason: 'send_failed' };
  }
}
