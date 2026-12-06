import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { login } from '../../services/authApi';
import iconMail from '../../assets/icons/icon-mail.svg';
import iconLock from '../../assets/icons/icon-lock.svg';
import iconEye from '../../assets/icons/icon-eye.svg';
import iconShieldBlue from '../../assets/icons/icon-shield-blue.svg';
import iconShieldTeal from '../../assets/icons/icon-shield-teal.svg';

type AuthRole = 'responder' | 'administrator';

export function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<AuthRole>('responder');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = role === 'administrator';

  function handleRoleSwitch(nextRole: AuthRole) {
    setRole(nextRole);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Enter a valid work email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (isAdmin && otp.replace(/\s+/g, '').length < 6) {
      setError('Enter the 6-digit one-time code from your authenticator app.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const result = await login({
        email: trimmedEmail,
        password,
        portalRole: isAdmin ? 'admin' : 'responder',
        otp: isAdmin ? otp : undefined,
      });

      navigate('/dashboard', {
        state: {
          user: result.user,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      headline={
        isAdmin
          ? 'Administration needs extra verification.'
          : 'Coordinate every report from one verified workspace.'
      }
      description={
        isAdmin
          ? 'Administrator sign-ins use a one-time code and every action is recorded in the audit log.'
          : 'Review citizen reports, verify them, assign the right team and keep an auditable record.'
      }
    >
      <div className="auth-segmented" role="tablist" aria-label="Account role">
        <button
          type="button"
          role="tab"
          aria-selected={!isAdmin}
          className={`auth-segmented-btn ${!isAdmin ? 'is-active' : ''}`}
          onClick={() => handleRoleSwitch('responder')}
        >
          Responder
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isAdmin}
          className={`auth-segmented-btn ${isAdmin ? 'is-active' : ''}`}
          onClick={() => handleRoleSwitch('administrator')}
        >
          Administrator
        </button>
      </div>

      <div className="auth-heading-group">
        <h2 className="auth-title">
          {isAdmin ? 'Administrator sign in' : 'Sign in to AEGIS'}
        </h2>
        <p className="auth-subtitle">
          {isAdmin
            ? 'Administrator accounts only.'
            : 'Use the account issued by your organisation.'}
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
          <label className="auth-label" htmlFor="work-email">
            Work email
          </label>
          <div className="auth-input-wrap">
            <img src={iconMail} alt="" width={20} height={20} style={{ flexShrink: 0 }} />
            <input
              id="work-email"
              type="email"
              className="auth-input"
              placeholder={
                isAdmin
                  ? 'sunita.shrestha@aegis-admin.demo'
                  : 'arun.karki@kathmandu-response.demo'
              }
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
        </div>

        <div className="auth-field">
          <label className="auth-label" htmlFor="password">
            Password
          </label>
          <div className="auth-input-wrap">
            <img src={iconLock} alt="" width={20} height={20} style={{ flexShrink: 0 }} />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="auth-icon-btn"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <img src={iconEye} alt="" width={20} height={20} />
            </button>
          </div>
        </div>

        {isAdmin ? (
          <div className="auth-field">
            <label className="auth-label" htmlFor="otp">
              One-time code
            </label>
            <div className="auth-input-wrap is-emphasized">
              <img src={iconShieldTeal} alt="" width={20} height={20} style={{ flexShrink: 0 }} />
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                className="auth-input"
                placeholder="482 913"
                maxLength={7}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <p className="auth-helper">Enter the 6-digit code from your authenticator app.</p>
          </div>
        ) : (
          <Link to="/forgot-password" className="auth-link">
            Forgot password?
          </Link>
        )}

        <button type="submit" className="auth-primary-btn" disabled={submitting}>
          {submitting
            ? 'Signing in...'
            : isAdmin
              ? 'Sign in as administrator'
              : 'Sign in'}
        </button>
      </form>

      <div className="auth-alert-blue">
        <img src={iconShieldBlue} alt="" width={20} height={20} style={{ flexShrink: 0 }} />
        <p>
          {isAdmin
            ? 'Not an administrator? Use the Responder tab. Access is checked after sign-in.'
            : 'Role-based access: responders see operations. Administration is for administrator accounts only.'}
        </p>
      </div>
    </AuthLayout>
  );
}
