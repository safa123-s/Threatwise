import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, LogOut, CheckCircle2, Calendar, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AGE_GROUPS } from '../services/mockData';
import AgeGroupBadge from '../components/AgeGroupBadge';
import LivesIndicator from '../components/LivesIndicator';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Profile.css';

export default function Profile() {
  const {
    user,
    maxLives,
    totalPoints,
    preferences,
    updateProfile,
    togglePreference,
    logoutMock,
  } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [ageGroup, setAgeGroup] = useState(user.ageGroup);
  const [savedBanner, setSavedBanner] = useState(false);

  const initials = (user.fullName || 'TW')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  function handleSaveProfile(e) {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || user.fullName,
      email: email.trim() || user.email,
      ageGroup,
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  }

  function handleLogout() {
    logoutMock();
    navigate('/login');
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <div className="page-header-copy">
            <span className="page-eyebrow">Account</span>
            <h1 className="page-title">Profile &amp; Settings</h1>
            <p className="page-subtitle">
              Manage your account details, age group, and basic UI preferences.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-danger-outline btn-sm"
            onClick={handleLogout}
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>

        <div className="profile-grid">
          {/* Left Summary Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card profile-summary-card">
              <div className="profile-avatar">{initials}</div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{user.fullName}</h2>
                <p
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--color-text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    marginTop: '0.2rem',
                  }}
                >
                  <Mail size={14} />
                  {user.email}
                </p>
              </div>

              <AgeGroupBadge ageGroupId={user.ageGroup} />

              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--color-text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <Calendar size={14} />
                Joined {user.joinedDate}
              </p>

              <div className="profile-stats-row">
                <div className="profile-mini-stat">
                  <small>Total Points</small>
                  <strong className="tabular-nums">{totalPoints} pts</strong>
                </div>
                <div className="profile-mini-stat">
                  <small>Daily Lives</small>
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.2rem' }}>
                    <LivesIndicator current={user.livesRemaining} max={maxLives} compact />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '0.45rem' }}>
                Daily Lives Policy Note
              </h3>
              <p className="card-description" style={{ fontSize: '0.87rem' }}>
                Every player receives <strong>5 lives per day</strong>. Final rules still
                to be decided by your team:
              </p>
              <ul
                style={{
                  marginTop: '0.7rem',
                  paddingLeft: '1.15rem',
                  fontSize: '0.84rem',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <li>Reset at midnight vs. 24 hours after last use</li>
                <li>Whether every failed attempt consumes one life</li>
                <li>Whether lives are shared across all games or per game</li>
              </ul>
            </div>
          </div>

          {/* Right Settings Forms Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">User Information</h2>
              </div>

              <PlaceholderNotice variant="info">
                Changes save to in-memory frontend state for preview. Connect to{' '}
                <code>/api/users/me</code> once Flask &amp; MySQL are ready.
              </PlaceholderNotice>

              {savedBanner && (
                <div
                  className="notice-banner notice-teal"
                  style={{ marginTop: '0.9rem' }}
                  role="status"
                >
                  <CheckCircle2 size={18} />
                  <span>Profile preview updated!</span>
                </div>
              )}

              <form
                onSubmit={handleSaveProfile}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  marginTop: '1.15rem',
                }}
              >
                <div className="form-group">
                  <label className="form-label" htmlFor="profile-name">
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    className="form-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="profile-email">
                    Email Address
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="profile-age">
                    Age Group (controls visible games)
                  </label>
                  <select
                    id="profile-age"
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
                </div>

                <div>
                  <button type="submit" className="btn btn-primary">
                    <Save size={16} />
                    Save Changes (Preview)
                  </button>
                </div>
              </form>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Account Preferences (UI Only)</h2>
              </div>

              <div>
                <div className="toggle-row">
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>Sound Effects</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                      Placeholder toggle for future game audio feedback
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.soundEffects}
                    aria-label="Toggle sound effects"
                    className={`toggle-switch${preferences.soundEffects ? ' on' : ''}`}
                    onClick={() => togglePreference('soundEffects')}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>

                <div className="toggle-row">
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>Safety Reminders</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                      Placeholder toggle for optional awareness reminders
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.emailTips}
                    aria-label="Toggle safety reminders"
                    className={`toggle-switch${preferences.emailTips ? ' on' : ''}`}
                    onClick={() => togglePreference('emailTips')}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>

                <div className="toggle-row">
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>Large Reading Mode</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                      Helpful preference option for Ages 60+ accessibility
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.highContrastText}
                    aria-label="Toggle large reading mode"
                    className={`toggle-switch${preferences.highContrastText ? ' on' : ''}`}
                    onClick={() => togglePreference('highContrastText')}
                  >
                    <span className="toggle-thumb" />
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Password Settings</h2>
                <span className="badge badge-locked">Backend TODO</span>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="curr-pw">
                    Current Password
                  </label>
                  <input
                    id="curr-pw"
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="new-pw">
                    New Password
                  </label>
                  <input
                    id="new-pw"
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                    disabled
                  />
                </div>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" disabled style={{ marginTop: '0.9rem' }}>
                Update Password (Backend Required)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
