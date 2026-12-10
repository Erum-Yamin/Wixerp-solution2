import type { VercelRequest, VercelResponse } from '@vercel/node';

type GoogleVerificationResponse = {
  success: boolean;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = req.body;
  const token =
    typeof body === 'object' && body !== null && 'token' in body && typeof body.token === 'string'
      ? body.token
      : '';
  if (!token) {
    return res.status(400).json({ error: 'A reCAPTCHA response is required.' });
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error('RECAPTCHA_SECRET_KEY is not configured.');
    return res.status(500).json({ error: 'CAPTCHA verification is not configured.' });
  }

  try {
    const googleResponse = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });

    if (!googleResponse.ok) {
      console.error(`Google reCAPTCHA verification returned HTTP ${googleResponse.status}.`);
      return res.status(502).json({ error: 'CAPTCHA verification is temporarily unavailable.' });
    }

    const result = (await googleResponse.json()) as GoogleVerificationResponse;
    if (!result.success) {
      return res.status(400).json({ error: 'CAPTCHA verification failed. Please try again.' });
    }

    return res.status(200).json({ verified: true });
  } catch (error) {
    console.error('Google reCAPTCHA verification request failed.', error);
    return res.status(502).json({ error: 'CAPTCHA verification is temporarily unavailable.' });
  }
}
