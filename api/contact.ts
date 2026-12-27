declare const process: {
  env: Record<string, string | undefined>;
};

interface ContactRequestBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  _honey?: string;
}

interface ServerlessRequest {
  method?: string;
  body?: ContactRequestBody | string;
}

interface ServerlessResponse {
  status: (code: number) => ServerlessResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error: 'Email service is not configured yet. Missing RESEND_API_KEY.',
    });
  }

  let data: ContactRequestBody;
  try {
    data =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as ContactRequestBody)
        : req.body ?? {};
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
  }

  // Silently drop honeypot spam-bot submissions
  if (typeof data._honey === 'string' && data._honey.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (name.length < 2 || !emailPattern.test(email) || subject.length < 3 || message.length < 10) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete all fields with valid information.',
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'aryanigavekar@gmail.com';
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const html = `
    <div style="background:#F5F2EB;padding:32px 20px;font-family:Arial,sans-serif;color:#1A1A1A;">
      <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E2DDD0;border-radius:14px;overflow:hidden;">
        <div style="background:#1A1A1A;padding:20px 24px;color:#F5F2EB;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:0.65;">Portfolio Inquiry</p>
          <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">${safeSubject}</h1>
        </div>
        <div style="padding:24px;">
          <p style="margin:0 0 8px;font-size:13px;color:#555;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
          <hr style="border:none;border-top:1px solid #EAE5D9;margin:16px 0;" />
          <p style="margin:0;font-size:14px;line-height:1.65;color:#1A1A1A;">${safeMessage}</p>
        </div>
      </div>
    </div>
  `.trim();

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio Inquiry: ${subject}`,
        html,
        text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      }),
    });

    const result = (await resendResponse.json().catch(() => null)) as
      | { id?: string; message?: string }
      | null;

    if (!resendResponse.ok) {
      return res.status(502).json({
        ok: false,
        error: result?.message || 'Resend rejected the email request.',
      });
    }

    return res.status(200).json({ ok: true, id: result?.id ?? null });
  } catch {
    return res.status(500).json({
      ok: false,
      error: 'Unable to reach email service right now.',
    });
  }
}
