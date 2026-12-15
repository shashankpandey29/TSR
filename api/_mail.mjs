import nodemailer from 'nodemailer';

const SUBMISSION_RECIPIENT = (process.env.INQUIRY_RECIPIENT_EMAIL || 'pandeyshashank520@gmail.com').trim();

export function parseJsonBody(req) {
  if (!req || !req.body) return {};
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }
  return typeof req.body === 'object' ? req.body : {};
}

export function sanitizeHeaderValue(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailBodies(subject, fields) {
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

export async function deliverEmailSubmission(req, options) {
  const { subject, replyTo, fields, formSubmitPayload } = options;
  const safeReplyTo = sanitizeHeaderValue(replyTo);
  const { safeSubject, text, html } = buildEmailBodies(subject, fields);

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
        connectionTimeout: 6000,
        greetingTimeout: 6000,
        socketTimeout: 8000,
      });

      await transporter.sendMail({
        from: `"TechSR Solution Website" <${smtpUser}>`,
        to: SUBMISSION_RECIPIENT,
        replyTo: safeReplyTo,
        subject: safeSubject,
        text,
        html,
      });
      return true;
    } catch (err) {
      console.error('SMTP delivery error:', err instanceof Error ? err.message : 'unknown');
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
          reply_to: safeReplyTo,
          subject: safeSubject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        return true;
      }
    } catch (err) {
      console.error('Resend delivery error:', err instanceof Error ? err.message : 'unknown');
    }
  }

  // 3. FormSubmit fallback relay
  const rawOrigin = req?.headers?.origin;
  const originHeader =
    (typeof rawOrigin === 'string' && rawOrigin) ||
    process.env.APP_URL ||
    'https://techsrsolution.in';

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SUBMISSION_RECIPIENT)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: originHeader,
        Referer: `${originHeader.replace(/\/$/, '')}/`,
      },
      body: JSON.stringify({
        ...formSubmitPayload,
        _subject: safeSubject,
        _template: 'table',
        _captcha: 'false',
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const json = await res.json().catch(() => null);
      if (json && json.success !== false && json.success !== 'false') {
        return true;
      }
    }
  } catch (err) {
    console.error('FormSubmit relay error:', err instanceof Error ? err.message : 'unknown');
  }

  return false;
}
