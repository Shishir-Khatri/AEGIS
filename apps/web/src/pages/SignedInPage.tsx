import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { fetchCurrentUser, getStoredUser, logout, type AuthUser } from '../services/authApi';
import iconCheck from '../assets/icons/icon-check.svg';

interface SignedInLocationState {
  user?: AuthUser;
}

export function SignedInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = (location.state as SignedInLocationState | null) ?? {};
  const [user, setUser] = useState<AuthUser | null>(
    () => locationState.user ?? getStoredUser()
  );

  useEffect(() => {
    let active = true;
    fetchCurrentUser().then((verifiedUser) => {
      if (!active) return;
      if (!verifiedUser) {
        navigate('/login', { replace: true });
      } else {
        setUser(verifiedUser);
      }
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const roleLabel = user?.role === 'admin' ? 'Administrator' : 'Responder';
  const accessLabel =
    user?.role === 'admin' ? 'Administration workspace' : 'Operations workspace';

  function handleSignOut() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <AuthLayout>
      <div className="auth-success-hero">
        <div className="auth-success-circle">
          <img src={iconCheck} alt="" width={38} height={38} />
        </div>
        <h2 className="auth-success-title">Signed in</h2>
        <p className="auth-success-subtitle">
          {user ? `${user.fullName} · ${roleLabel} · ${user.organisation}.` : 'Verifying session...'}{' '}
          You are logged in.
        </p>
      </div>

      <div className="auth-details">
        <div className="auth-detail-row">
          <span className="auth-detail-label">Role</span>
          <span className="auth-detail-value">{roleLabel}</span>
        </div>
        <div className="auth-divider" />
        <div className="auth-detail-row">
          <span className="auth-detail-label">Organisation</span>
          <span className="auth-detail-value">
            {user?.organisation ?? 'Kathmandu Response (Demo)'}
          </span>
        </div>
        <div className="auth-divider" />
        <div className="auth-detail-row">
          <span className="auth-detail-label">Access</span>
          <span className="auth-detail-value">{accessLabel}</span>
        </div>
      </div>

      <button type="button" className="auth-secondary-btn" onClick={handleSignOut}>
        Sign out
      </button>
    </AuthLayout>
  );
}
