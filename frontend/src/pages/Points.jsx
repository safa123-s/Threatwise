import { Link } from 'react-router-dom';
import { Trophy, Gamepad2, ShieldAlert, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AgeGroupBadge from '../components/AgeGroupBadge';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Points.css';

export default function Points() {
  const {
    user,
    gamesForAgeGroup,
    totalPoints,
    totalCompletedLevels,
    totalLevelsCount,
  } = useApp();

  const totalMaxPoints = gamesForAgeGroup.reduce((sum, g) => sum + g.maxPoints, 0);

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <div className="page-header-copy">
            <span className="page-eyebrow">Scoring Summary</span>
            <h1 className="page-title">Points &amp; Breakdown</h1>
            <p className="page-subtitle">
              View your total points and game-wise points earned across completed levels.
            </p>
          </div>
          <AgeGroupBadge ageGroupId={user.ageGroup} />
        </div>

        <div className="points-hero">
          <div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.84rem',
                fontWeight: 600,
                opacity: 0.85,
                marginBottom: '0.35rem',
              }}
            >
              <Trophy size={17} color="#1e1b18" fill="#ffd43b" />
              Total Points (Sample Data)
            </span>
            <div className="points-hero-value tabular-nums">{totalPoints} pts</div>
            <p style={{ fontSize: '0.9rem', fontWeight: 700, opacity: 0.88, marginTop: '0.4rem' }}>
              Out of {totalMaxPoints} possible sample points in your current age group
            </p>
          </div>

          <div className="points-hero-meta">
            <div className="points-mini-box">
              <small>Completed Levels</small>
              <strong className="tabular-nums">
                {totalCompletedLevels} / {totalLevelsCount}
              </strong>
            </div>
            <div className="points-mini-box">
              <small>Games Tracked</small>
              <strong className="tabular-nums">{gamesForAgeGroup.length}</strong>
            </div>
            <div className="points-mini-box">
              <small>Detector Points</small>
              <strong className="tabular-nums">0 pts</strong>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <PlaceholderNotice variant="teal" title="Points policy reminder">
            Points are earned exclusively by playing cybersecurity games. Using the{' '}
            <strong>Threat Detector</strong> never awards points and never deducts daily
            lives.
          </PlaceholderNotice>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Game-Wise Points Breakdown</h2>
              <p className="card-description">
                Sample UI values mapped to the future <code>User_Points</code> database
                table.
              </p>
            </div>
            <Link to="/games" className="btn btn-secondary btn-sm">
              <Gamepad2 size={15} />
              Go to Games
            </Link>
          </div>

          <div className="points-table-wrapper">
            <table className="points-table">
              <thead>
                <tr>
                  <th>Game</th>
                  <th>Category</th>
                  <th>Levels Completed</th>
                  <th>Points Earned</th>
                  <th>Progress</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {gamesForAgeGroup.map((game) => {
                  const pct = Math.round((game.pointsEarned / game.maxPoints) * 100);
                  return (
                    <tr key={game.id}>
                      <td>
                        <strong>{game.title}</strong>
                      </td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>
                        {game.category}
                      </td>
                      <td className="tabular-nums">
                        {game.completedLevels} / {game.totalLevels}
                      </td>
                      <td className="tabular-nums">
                        <strong>{game.pointsEarned}</strong>{' '}
                        <span style={{ color: 'var(--color-text-muted)' }}>
                          / {game.maxPoints} pts
                        </span>
                      </td>
                      <td className="points-bar-cell">
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <Link
                          to={`/games/${game.id}/levels`}
                          className="btn btn-ghost btn-sm"
                        >
                          Levels
                          <ArrowRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div
          className="card"
          style={{
            marginTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            background: 'var(--color-surface-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldAlert size={20} color="var(--color-teal)" />
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              Need to check a suspicious message, link, or QR code? The Threat Detector
              is always free to use without affecting your score.
            </span>
          </div>
          <Link to="/threat-detector" className="btn btn-teal btn-sm">
            Open Threat Detector
          </Link>
        </div>
      </div>
    </div>
  );
}
