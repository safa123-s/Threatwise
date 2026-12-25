import { Link } from 'react-router-dom';
import {
  Trophy,
  Heart,
  Target,
  Gamepad2,
  ScanSearch,
  Layers,
  User,
  ArrowRight,
  Award,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_ACTIVITY } from '../services/mockData';
import LivesIndicator from '../components/LivesIndicator';
import AgeGroupBadge from '../components/AgeGroupBadge';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Dashboard.css';

export default function Dashboard() {
  const {
    user,
    maxLives,
    currentAgeGroupInfo,
    gamesForAgeGroup,
    totalPoints,
    totalCompletedLevels,
    totalLevelsCount,
  } = useApp();

  const progressPct =
    totalLevelsCount > 0 ? Math.round((totalCompletedLevels / totalLevelsCount) * 100) : 0;

  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  return (
    <div className="page-wrapper">
      <div className="container">
        <section className="dash-hero-banner">
          <div>
            <span className="page-eyebrow" style={{ background: '#ffffff' }}>
              Player Hub
            </span>
            <h1 className="page-title">
              Hey, {user.fullName}!{' '}
              <span className="dash-wave" aria-hidden="true">
                👋
              </span>
            </h1>
            <p className="page-subtitle" style={{ maxWidth: '520px', color: '#3b332c' }}>
              Check your shiny points, daily hearts, and next unlocked game level.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                marginTop: '1rem',
                alignItems: 'center',
              }}
            >
              <AgeGroupBadge ageGroupId={user.ageGroup} />
              <Link to="/games" className="btn btn-primary btn-sm">
                <Gamepad2 size={15} />
                Open Games
              </Link>
              <Link to="/threat-detector" className="btn btn-secondary btn-sm">
                <ScanSearch size={15} />
                Detector
              </Link>
            </div>
          </div>

          <div className="progress-ring-card">
            <svg className="progress-ring-svg" viewBox="0 0 64 64" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="#efe6d8"
                strokeWidth="8"
              />
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="#22c55e"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--color-text-muted)',
                  display: 'block',
                }}
              >
                Progress
              </span>
              <strong
                className="tabular-nums"
                style={{
                  fontSize: '1.55rem',
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-ink)',
                }}
              >
                {progressPct}%
              </strong>
              <span
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--color-text-secondary)',
                  display: 'block',
                }}
              >
                {totalCompletedLevels}/{totalLevelsCount} levels
              </span>
            </div>
          </div>
        </section>

        <PlaceholderNotice variant="info" title="Sample preview data">
          Numbers shown here are playful placeholder values so your team can review the
          layout before connecting Flask &amp; MySQL.
        </PlaceholderNotice>

        {/* Top Stats Grid */}
        <div className="grid-4" style={{ marginTop: '1.3rem' }}>
          <div className="card stat-card card-interactive" style={{ background: '#fff9db' }}>
            <div className="stat-card-top">
              <span className="stat-label">Total Points</span>
              <div className="stat-icon" style={{ background: '#ffd43b' }}>
                <Trophy size={19} color="#1e1b18" />
              </div>
            </div>
            <div className="stat-value tabular-nums">{totalPoints}</div>
            <span className="stat-note">Earned from games only</span>
          </div>

          <div className="card stat-card card-interactive" style={{ background: '#fff0f3' }}>
            <div className="stat-card-top">
              <span className="stat-label">Daily Lives</span>
              <div className="stat-icon" style={{ background: '#fb7185' }}>
                <Heart size={19} color="#ffffff" fill="#ffffff" />
              </div>
            </div>
            <div style={{ paddingTop: '0.2rem' }}>
              <LivesIndicator current={user.livesRemaining} max={maxLives} />
            </div>
            <span className="stat-note">5 lives per day (rule TBD)</span>
          </div>

          <div className="card stat-card card-interactive" style={{ background: '#ecfdf5' }}>
            <div className="stat-card-top">
              <span className="stat-label">Overall Progress</span>
              <div className="stat-icon" style={{ background: '#4ade80' }}>
                <Target size={19} color="#1e1b18" />
              </div>
            </div>
            <div className="stat-value tabular-nums">{progressPct}%</div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="stat-note">
              {totalCompletedLevels} of {totalLevelsCount} levels done
            </span>
          </div>

          <div className="card stat-card card-interactive" style={{ background: '#e0f2fe' }}>
            <div className="stat-card-top">
              <span className="stat-label">Your Games</span>
              <div className="stat-icon" style={{ background: '#38bdf8' }}>
                <Sparkles size={19} color="#1e1b18" />
              </div>
            </div>
            <div className="stat-value tabular-nums">{gamesForAgeGroup.length}</div>
            <span className="stat-note">{currentAgeGroupInfo.style}</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-layout">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Your Age-Group Games</h2>
                <p className="card-description">
                  Picked for Ages {currentAgeGroupInfo.label}
                </p>
              </div>
              <Link to="/games" className="btn btn-secondary btn-sm">
                View All
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="dash-game-list">
              {gamesForAgeGroup.map((game) => {
                const pct = Math.round((game.completedLevels / game.totalLevels) * 100);
                return (
                  <div key={game.id} className="dash-game-row">
                    <div className="dash-game-row-top">
                      <div>
                        <strong style={{ fontSize: '1.05rem', fontFamily: 'var(--font-display)' }}>
                          {game.title}
                        </strong>
                        <p style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                          {game.completedLevels} / {game.totalLevels} levels ·{' '}
                          <span className="tabular-nums" style={{ color: '#c2410c' }}>
                            {game.pointsEarned} pts
                          </span>
                        </p>
                      </div>
                      <Link
                        to={`/games/${game.id}/levels`}
                        className="btn btn-primary btn-sm"
                      >
                        Play Levels
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Jump To</h2>
              </div>
              <div className="quick-actions-grid">
                <Link to="/levels" className="quick-action-tile" style={{ background: '#e0f2fe' }}>
                  <Layers size={18} />
                  Levels
                </Link>
                <Link to="/points" className="quick-action-tile" style={{ background: '#fff3b0' }}>
                  <Award size={18} />
                  Points
                </Link>
                <Link to="/threat-detector" className="quick-action-tile" style={{ background: '#ccfbf1' }}>
                  <ScanSearch size={18} />
                  Detector
                </Link>
                <Link to="/profile" className="quick-action-tile" style={{ background: '#f3e8ff' }}>
                  <User size={18} />
                  Profile
                </Link>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Recent Fun (Sample)</h2>
              </div>
              <div className="activity-list">
                {SAMPLE_ACTIVITY.map((item) => (
                  <div key={item.id} className="activity-item">
                    <span
                      className="activity-dot"
                      style={{
                        background:
                          item.type === 'completed'
                            ? '#22c55e'
                            : item.type === 'unlocked'
                            ? '#ffd43b'
                            : '#38bdf8',
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.9rem',
                          fontWeight: 800,
                        }}
                      >
                        <span>{item.title}</span>
                        <span
                          className="mono"
                          style={{
                            fontSize: '0.7rem',
                            color: 'var(--color-text-muted)',
                          }}
                        >
                          {item.when}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
