import ReCAPTCHA from 'react-google-recaptcha';
import { useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

type CaptchaFormProps = {
  children: ReactNode;
  className: string;
  renderSubmit: (isVerifying: boolean) => ReactNode;
};

export default function CaptchaForm({ children, className, renderSubmit }: CaptchaFormProps) {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isVerifying) return;

    const token = captchaRef.current?.getValue();
    if (!token) {
      setIsError(true);
      setMessage('Please complete the reCAPTCHA checkbox.');
      return;
    }

    setIsVerifying(true);
    setMessage('Verifying reCAPTCHA...');
    setIsError(false);

    try {
      const response = await fetch('/api/verify-captcha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const result: { verified?: boolean; error?: string } = await response.json();

      if (!response.ok || !result.verified) {
        throw new Error(result.error || 'CAPTCHA verification failed. Please try again.');
      }

      setMessage('CAPTCHA verified. This form does not send or store your details.');
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : 'CAPTCHA verification failed. Please try again.');
    } finally {
      captchaRef.current?.reset();
      setIsVerifying(false);
    }
  };

  return (
    <form className={className} onSubmit={handleSubmit}>
      {children}
      {siteKey ? (
        <ReCAPTCHA ref={captchaRef} sitekey={siteKey} />
      ) : (
        <p className="text-sm text-red-600" role="alert">
          reCAPTCHA is not configured. Set VITE_RECAPTCHA_SITE_KEY to enable it.
        </p>
      )}
      {message && (
        <p className={`text-xs ${isError ? 'text-red-600' : 'text-slate-text'}`} role="status" aria-live="polite">
          {message}
        </p>
      )}
      {renderSubmit(isVerifying)}
    </form>
  );
}
