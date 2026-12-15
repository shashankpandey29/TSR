import { deliverEmailSubmission, parseJsonBody } from './_mail.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  try {
    const body = parseJsonBody(req);
    const { fullName, email, phone, position, experience, resumeFileName, coverLetter } = body;

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      res.status(400).json({ ok: false, error: 'Please provide your full name.' });
      return;
    }
    if (
      !email ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!position || typeof position !== 'string' || !position.trim()) {
      res.status(400).json({ ok: false, error: 'Please select a position.' });
      return;
    }

    const cleanName = fullName.trim().slice(0, 160);
    const cleanEmail = email.trim().slice(0, 200);
    const cleanPhone =
      typeof phone === 'string' && phone.trim() ? phone.trim().slice(0, 60) : 'Not provided';
    const cleanPosition = position.trim().slice(0, 160);
    const cleanExp =
      typeof experience === 'string' && experience.trim()
        ? experience.trim().slice(0, 80)
        : 'Not specified';
    const cleanResume =
      typeof resumeFileName === 'string' && resumeFileName.trim()
        ? resumeFileName.trim().slice(0, 200)
        : 'No file attached';
    const cleanCover =
      typeof coverLetter === 'string' && coverLetter.trim()
        ? coverLetter.trim().slice(0, 5000)
        : 'Not provided';

    const delivered = await deliverEmailSubmission(req, {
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

    if (!delivered) {
      res.status(503).json({
        ok: false,
        error: 'Unable to submit your application right now. Please try again or email info@techsrsolution.in.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: 'Your application has been received.',
    });
  } catch (err) {
    console.error('Vercel career handler error:', err instanceof Error ? err.message : 'unknown');
    res.status(500).json({
      ok: false,
      error: 'Unable to submit your application right now. Please try again.',
    });
  }
}
