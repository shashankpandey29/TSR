import { deliverEmailSubmission, parseJsonBody } from './_mail.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  try {
    const body = parseJsonBody(req);
    const {
      fullName,
      corporateEmail,
      phone,
      organization,
      serviceRequested,
      budgetRange,
      message,
    } = body;

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      res.status(400).json({ ok: false, error: 'Please provide your name.' });
      return;
    }
    if (
      !corporateEmail ||
      typeof corporateEmail !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(corporateEmail.trim())
    ) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ ok: false, error: 'Please describe what you need.' });
      return;
    }

    const cleanName = fullName.trim().slice(0, 160);
    const cleanEmail = corporateEmail.trim().slice(0, 200);
    const cleanPhone =
      typeof phone === 'string' && phone.trim() ? phone.trim().slice(0, 60) : 'Not provided';
    const cleanCompany =
      typeof organization === 'string' && organization.trim()
        ? organization.trim().slice(0, 160)
        : 'Not provided';
    const cleanService =
      typeof serviceRequested === 'string' && serviceRequested.trim()
        ? serviceRequested.trim().slice(0, 160)
        : 'General Inquiry';
    const cleanBudget =
      typeof budgetRange === 'string' && budgetRange.trim()
        ? budgetRange.trim().slice(0, 100)
        : 'Not specified';
    const cleanMessage = message.trim().slice(0, 5000);

    const delivered = await deliverEmailSubmission(req, {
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

    if (!delivered) {
      res.status(503).json({
        ok: false,
        error: 'Unable to send your inquiry right now. Please try again or email info@techsrsolution.in.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: 'Your inquiry has been received. Our team will get back to you shortly.',
    });
  } catch (err) {
    console.error('Vercel inquiry handler error:', err instanceof Error ? err.message : 'unknown');
    res.status(500).json({
      ok: false,
      error: 'Unable to submit your inquiry right now. Please try again.',
    });
  }
}
