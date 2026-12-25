import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Auth.css';

export default function Login() {
  const { loginMock } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }
    setError('');
    loginMock({ email: email.trim() });
    navigate('/dashboard');
  }

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <aside className="auth-aside">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
              <div className="brand-mark" style={{ background: '#ff6b4a', color: '#ffffff' }}>
                <ShieldCheck size={20} />
              </div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                ThreatWise
              </strong>
            </div>
            <h2>Welcome back</h2>
            <p>
              Sign in to view your dashboard, daily lives, unlocked levels, and game
              points.
            </p>
          </div>

          <ul className="auth-aside-list">
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Continue from your last unlocked game level
            </li>
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Track your 5 daily lives and game-wise points
            </li>
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Access the independent Threat Detector tools anytime
            </li>
          </ul>
        </aside>

        <div className="auth-form-pane">
          <h1>Log In</h1>
          <p className="auth-form-subtitle">
            Enter your account credentials to continue.
          </p>

          <PlaceholderNotice variant="info" title="Frontend preview mode">
            Backend authentication is not yet connected. Submitting this form loads the
            demo dashboard using your entered email.
          </PlaceholderNotice>

          <form className="auth-form" onSubmit={handleSubmit} style={{ marginTop: '1.15rem' }}>
            {error && (
              <div className="notice-banner notice-warning" role="alert">
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">
                Password
              </label>
              <div className="password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="auth-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.83rem' }}>
                Password reset (backend TODO)
              </span>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              Log In
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-footer-text">
            Don’t have an account?{' '}
            <Link to="/signup" className="auth-link">
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
