import type { ReactNode } from 'react';
import iconShieldBrand from '../assets/icons/icon-shield-brand.svg';
import iconShieldDemo from '../assets/icons/icon-shield-demo.svg';
import '../features/auth/auth.css';

interface AuthLayoutProps {
  headline?: string;
  description?: string;
  children: ReactNode;
}

export function AuthLayout({
  headline = 'Coordinate every report from one verified workspace.',
  description = 'Review citizen reports, verify them, assign the right team and keep an auditable record.',
  children,
}: AuthLayoutProps) {
  return (
    <div className="auth-shell">
      <aside className="auth-brand-panel">
        <div className="auth-brand-header">
          <div className="auth-brand-tile">
            <img src={iconShieldBrand} alt="" width={24} height={24} />
          </div>
          <div>
            <p className="auth-brand-title">AEGIS</p>
            <p className="auth-brand-subtitle">Emergency response coordination</p>
          </div>
        </div>

        <div className="auth-brand-copy">
          <h1 className="auth-brand-headline">{headline}</h1>
          <p className="auth-brand-description">{description}</p>
        </div>

        <div className="auth-demo-card">
          <img src={iconShieldDemo} alt="" width={20} height={20} style={{ flexShrink: 0 }} />
          <p>
            Demonstration environment. Accounts and organisations are simulated. AEGIS does not
            connect to live police, ambulance or government systems.
          </p>
        </div>
      </aside>

      <main className="auth-form-panel">
        <div className="auth-form-column">{children}</div>
      </main>
    </div>
  );
}
