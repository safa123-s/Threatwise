import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AGE_GROUPS } from '../services/mockData';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Auth.css';

export default function Signup() {
  const { signupMock } = useApp();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [ageGroup, setAgeGroup] = useState('18-59');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in your name, email, and password.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    signupMock({ fullName: fullName.trim(), email: email.trim(), ageGroup });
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
            <h2>Create your account</h2>
            <p>
              Choose your age group so ThreatWise shows games tailored to your style.
            </p>
          </div>

          <ul className="auth-aside-list">
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Ages 6–12: Story-based adventures
            </li>
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Ages 13–17: Detective games &amp; puzzles
            </li>
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Ages 18–59: Realistic cybersecurity scenarios
            </li>
            <li>
              <CheckCircle2 size={17} color="#15803d" />
              Ages 60+: Simple scam-awareness games
            </li>
          </ul>
        </aside>

        <div className="auth-form-pane">
          <h1>Sign Up</h1>
          <p className="auth-form-subtitle">
            Set up your profile to start from Level 1 with 5 daily lives.
          </p>

          <PlaceholderNotice variant="info" title="Frontend preview mode">
            Submitting this form updates your in-memory demo profile and opens the
            dashboard. Database storage will be connected in Flask &amp; MySQL.
          </PlaceholderNotice>

          <form className="auth-form" onSubmit={handleSubmit} style={{ marginTop: '1.1rem' }}>
            {error && (
              <div className="notice-banner notice-warning" role="alert">
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="signup-name">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                className="form-input"
                placeholder="e.g. Alex Rivera"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-email">
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-age">
                Age Group
              </label>
              <select
                id="signup-age"
                className="form-select"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
              >
                {AGE_GROUPS.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.label} — {group.style}
                  </option>
                ))}
              </select>
              <span className="form-hint">
                You can preview or change this anytime on the Profile page.
              </span>
            </div>

            <div className="grid-2" style={{ gap: '0.85rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-password">
                  Password
                </label>
                <div className="password-wrapper">
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signup-confirm">
                  Confirm Password
                </label>
                <input
                  id="signup-confirm"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              Create Account
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="auth-footer-text">
            Already have an account?{' '}
            <Link to="/login" className="auth-link">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
