import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { forgotPassword } from '../../services/authApi';
import iconMail from '../../assets/icons/icon-mail.svg';
import iconCheck from '../../assets/icons/icon-check.svg';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid work email address.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await forgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send reset link.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout>
      {sent ? (
        <>
          <div className="auth-success-hero">
            <div className="auth-success-circle">
              <img src={iconCheck} alt="" width={38} height={38} />
            </div>
            <h2 className="auth-success-title">Reset link sent</h2>
            <p className="auth-success-subtitle">
              If an account exists for <strong>{email}</strong>, password reset instructions have
              been sent.
            </p>
          </div>
          <Link to="/login" className="auth-primary-btn" style={{ textDecoration: 'none' }}>
            Back to sign in
          </Link>
        </>
      ) : (
        <>
          <div className="auth-heading-group">
            <h2 className="auth-title">Reset your password</h2>
            <p className="auth-subtitle">
              Enter your organisation email and we will send a reset link.
            </p>
          </div>

          {error && (
            <div className="auth-alert-error" role="alert">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
          >
            <div className="auth-field">
              <label className="auth-label" htmlFor="reset-email">
                Work email
              </label>
              <div className="auth-input-wrap">
                <img src={iconMail} alt="" width={20} height={20} style={{ flexShrink: 0 }} />
                <input
                  id="reset-email"
                  type="email"
                  className="auth-input"
                  placeholder="arun.karki@kathmandu-response.demo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="auth-primary-btn" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send reset link'}
            </button>

            <Link to="/login" className="auth-link">
              Back to sign in
            </Link>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
