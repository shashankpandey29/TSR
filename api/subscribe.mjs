import { deliverEmailSubmission, parseJsonBody } from './_mail.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  try {
    const body = parseJsonBody(req);
    const { email } = body;

    if (
      !email ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const cleanEmail = email.trim().slice(0, 200);

    const delivered = await deliverEmailSubmission(req, {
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

    if (!delivered) {
      res.status(503).json({
        ok: false,
        error: 'Unable to subscribe right now. Please try again later.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: 'Subscription confirmed. Thank you!',
    });
  } catch (err) {
    console.error('Vercel subscribe handler error:', err instanceof Error ? err.message : 'unknown');
    res.status(500).json({
      ok: false,
      error: 'Unable to subscribe right now. Please try again.',
    });
  }
}
