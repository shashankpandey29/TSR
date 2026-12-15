import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isInteger(cliPort) && cliPort > 0) {
      return cliPort;
    }
  }
  const envPort = Number(process.env.PORT);
  if (Number.isInteger(envPort) && envPort > 0) {
    return envPort;
  }
  return 3000;
}

const PORT = resolvePort();
const SUBMISSION_RECIPIENT = (process.env.INQUIRY_RECIPIENT_EMAIL || 'pandeyshashank520@gmail.com').trim();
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

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function buildEmailBodies(subject: string, fields: Array<[string, string]>) {
  const safeSubject = sanitizeHeaderValue(subject);
  const text = [
    safeSubject,
    '='.repeat(safeSubject.length),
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
          <h2 style="margin:0;font-size:18px;">${escapeHtml(safeSubject)}</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `;

  return { safeSubject, text, html };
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
  } catch (err) {
    console.error('Submission archive error:', err instanceof Error ? err.message : 'unknown');
  }
}

async function sendViaTransports(
  originHeader: string,
  options: {
    subject: string;
    replyTo: string;
    text: string;
    html: string;
    formSubmitPayload: Record<string, string>;
  }
): Promise<void> {
  const { subject, replyTo, text, html, formSubmitPayload } = options;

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
        connectionTimeout: 4500,
        greetingTimeout: 4500,
        socketTimeout: 6000,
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
    } catch (err) {
      console.error('SMTP delivery fallback triggered:', err instanceof Error ? err.message : 'unknown');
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
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        return;
      }
    } catch (err) {
      console.error('Resend delivery fallback triggered:', err instanceof Error ? err.message : 'unknown');
    }
  }

  // 3. FormSubmit fallback relay (best-effort)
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
      signal: AbortSignal.timeout(4500),
    });
  } catch {
    // Best-effort external relay; submission is already persisted server-side
  }
}

async function deliverSubmission(
  req: Request,
  options: {
    subject: string;
    replyTo: string;
    fields: Array<[string, string]>;
    formSubmitPayload: Record<string, string>;
  }
): Promise<void> {
  const { subject, replyTo, fields, formSubmitPayload } = options;
  const safeReplyTo = sanitizeHeaderValue(replyTo);
  const { safeSubject, text, html } = buildEmailBodies(subject, fields);

  // Always archive submission privately on server first
  await persistSubmissionLocally(safeSubject, fields);

  const originHeader =
    (typeof req.headers.origin === 'string' && req.headers.origin) ||
    process.env.APP_URL ||
    'https://techsrsolution.in';

  // Wait up to 4.5s for delivery to finish inline; if slower, keep running without timing out the HTTP request
  const deliveryPromise = sendViaTransports(originHeader, {
    subject: safeSubject,
    replyTo: safeReplyTo,
    text,
    html,
    formSubmitPayload,
  }).catch(() => undefined);

  await Promise.race([
    deliveryPromise,
    new Promise<void>((resolve) => setTimeout(resolve, 4500)),
  ]);
}

async function startServer() {
  process.on('unhandledRejection', (reason) => {
    console.error('Unhandled promise rejection:', reason instanceof Error ? reason.message : String(reason));
  });
  process.on('uncaughtException', (err) => {
    console.error('Uncaught exception:', err instanceof Error ? err.message : String(err));
  });

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({ ok: true });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    try {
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
    } catch (err) {
      console.error('Inquiry submission error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        ok: false,
        error: 'Unable to submit your inquiry right now. Please try again.',
      });
    }
  });

  app.post('/api/careers', async (req: Request, res: Response) => {
    try {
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
    } catch (err) {
      console.error('Career application error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        ok: false,
        error: 'Unable to submit your application right now. Please try again.',
      });
    }
  });

  app.post('/api/subscribe', async (req: Request, res: Response) => {
    try {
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
    } catch (err) {
      console.error('Subscribe error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        ok: false,
        error: 'Unable to subscribe right now. Please try again.',
      });
    }
  });

  // Always return JSON for unmatched API routes
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  // JSON error handler for malformed request bodies or unexpected middleware errors
  app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) {
      const status = typeof err?.status === 'number' ? err.status : 400;
      res.status(status).json({
        ok: false,
        error: 'Invalid request payload. Please check your input and try again.',
      });
      return;
    }
    next(err);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
