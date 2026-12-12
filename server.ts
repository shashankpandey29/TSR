import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const SUBMISSION_RECIPIENT = process.env.INQUIRY_RECIPIENT_EMAIL || 'pandeyshashank520@gmail.com';
const DATA_DIR = path.resolve(__dirname, '.data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.jsonl');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailBodies(subject: string, fields: Array<[string, string]>) {
  const text = [
    subject,
    '='.repeat(subject.length),
    '',
    ...fields.map(([label, val]) => `${label}: ${val}`),
  ].join('\n');

  const rowsHtml = fields
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#1e293b;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#334155;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#f8fafc;padding:24px;">
      <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        <div style="background:#0f172a;color:#ffffff;padding:18px 24px;">
          <h2 style="margin:0;font-size:18px;">${escapeHtml(subject)}</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `;

  return { text, html };
}

async function persistSubmissionLocally(
  subject: string,
  fields: Array<[string, string]>
): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const record = {
      receivedAt: new Date().toISOString(),
      recipient: SUBMISSION_RECIPIENT,
      subject,
      data: Object.fromEntries(fields),
    };
    await fs.appendFile(SUBMISSIONS_FILE, `${JSON.stringify(record)}\n`, 'utf8');
  } catch {
    // Non-fatal fallback storage safeguard
  }
}

async function deliverSubmission(
  req: express.Request,
  options: {
    subject: string;
    replyTo: string;
    fields: Array<[string, string]>;
    formSubmitPayload: Record<string, string>;
  }
): Promise<void> {
  const { subject, replyTo, fields, formSubmitPayload } = options;
  const { text, html } = buildEmailBodies(subject, fields);

  // Always archive submission privately on server
  await persistSubmissionLocally(subject, fields);

  // 1. Direct Gmail / SMTP delivery via Nodemailer when GMAIL_APP_PASSWORD or SMTP_PASS is set
  const smtpPass = (process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '').replace(/\s+/g, '');
  const smtpUser = (process.env.SMTP_USER || SUBMISSION_RECIPIENT).trim();

  if (smtpPass && smtpUser) {
    try {
      const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
      const smtpPort = Number(process.env.SMTP_PORT) || 465;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      });

      await transporter.sendMail({
        from: `"TechSR Solution Website" <${smtpUser}>`,
        to: SUBMISSION_RECIPIENT,
        replyTo,
        subject,
        text,
        html,
      });
      return;
    } catch {
      // Fall through to next transport if SMTP fails
    }
  }

  // 2. Resend API delivery if RESEND_API_KEY is configured
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'TechSR Solution <onboarding@resend.dev>',
          to: [SUBMISSION_RECIPIENT],
          reply_to: replyTo,
          subject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        return;
      }
    } catch {
      // Fall through to FormSubmit relay
    }
  }

  // 3. FormSubmit fallback relay (best-effort)
  const originHeader =
    (typeof req.headers.origin === 'string' && req.headers.origin) ||
    process.env.APP_URL ||
    'https://techsrsolution.in';

  try {
    await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SUBMISSION_RECIPIENT)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: originHeader,
        Referer: `${originHeader.replace(/\/$/, '')}/`,
      },
      body: JSON.stringify({
        ...formSubmitPayload,
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Best-effort external relay; submission is already persisted server-side
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/inquiries', async (req, res) => {
    const { fullName, corporateEmail, phone, organization, serviceRequested, budgetRange, message } = req.body || {};

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      res.status(400).json({ ok: false, error: 'Please provide your name.' });
      return;
    }
    if (!corporateEmail || typeof corporateEmail !== 'string' || !corporateEmail.includes('@')) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ ok: false, error: 'Please describe what you need.' });
      return;
    }

    const cleanName = fullName.trim();
    const cleanEmail = corporateEmail.trim();
    const cleanPhone = typeof phone === 'string' && phone.trim() ? phone.trim() : 'Not provided';
    const cleanCompany = typeof organization === 'string' && organization.trim() ? organization.trim() : 'Not provided';
    const cleanService = typeof serviceRequested === 'string' && serviceRequested.trim() ? serviceRequested.trim() : 'General Inquiry';
    const cleanBudget = typeof budgetRange === 'string' && budgetRange.trim() ? budgetRange.trim() : 'Not specified';
    const cleanMessage = message.trim();

    await deliverSubmission(req, {
      subject: `New Inquiry from ${cleanName} - TechSR Solution`,
      replyTo: cleanEmail,
      fields: [
        ['Form', 'Contact & Project Inquiry'],
        ['Name', cleanName],
        ['Work Email', cleanEmail],
        ['Company', cleanCompany],
        ['Phone', cleanPhone],
        ['Message', cleanMessage],
      ],
      formSubmitPayload: {
        formType: 'Contact & Project Inquiry',
        name: cleanName,
        email: cleanEmail,
        company: cleanCompany,
        phone: cleanPhone,
        service: cleanService,
        budget: cleanBudget,
        message: cleanMessage,
      },
    });

    res.status(200).json({
      ok: true,
      message: 'Your inquiry has been received. Our team will get back to you shortly.',
    });
  });

  app.post('/api/careers', async (req, res) => {
    const { fullName, email, phone, position, experience, resumeFileName, coverLetter } = req.body || {};

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      res.status(400).json({ ok: false, error: 'Please provide your full name.' });
      return;
    }
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!position || typeof position !== 'string' || !position.trim()) {
      res.status(400).json({ ok: false, error: 'Please select a position.' });
      return;
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = typeof phone === 'string' && phone.trim() ? phone.trim() : 'Not provided';
    const cleanPosition = position.trim();
    const cleanExp = typeof experience === 'string' && experience.trim() ? experience.trim() : 'Not specified';
    const cleanResume = typeof resumeFileName === 'string' && resumeFileName.trim() ? resumeFileName.trim() : 'No file attached';
    const cleanCover = typeof coverLetter === 'string' && coverLetter.trim() ? coverLetter.trim() : 'Not provided';

    await deliverSubmission(req, {
      subject: `Career Application: ${cleanPosition} from ${cleanName} - TechSR Solution`,
      replyTo: cleanEmail,
      fields: [
        ['Form', 'Career Application'],
        ['Position', cleanPosition],
        ['Experience', cleanExp],
        ['Candidate Name', cleanName],
        ['Email', cleanEmail],
        ['Phone', cleanPhone],
        ['Resume File', cleanResume],
        ['Cover Letter / Profile', cleanCover],
      ],
      formSubmitPayload: {
        formType: 'Career Application',
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        position: cleanPosition,
        experience: cleanExp,
        resumeFile: cleanResume,
        coverLetter: cleanCover,
      },
    });

    res.status(200).json({
      ok: true,
      message: 'Your application has been received.',
    });
  });

  app.post('/api/subscribe', async (req, res) => {
    const { email } = req.body || {};

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const cleanEmail = email.trim();

    await deliverSubmission(req, {
      subject: `New Tech Insights Subscription: ${cleanEmail} - TechSR Solution`,
      replyTo: cleanEmail,
      fields: [
        ['Form', 'Newsletter Subscription'],
        ['Subscriber Email', cleanEmail],
      ],
      formSubmitPayload: {
        formType: 'Newsletter Subscription',
        email: cleanEmail,
      },
    });

    res.status(200).json({
      ok: true,
      message: 'Subscription confirmed. Thank you!',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
