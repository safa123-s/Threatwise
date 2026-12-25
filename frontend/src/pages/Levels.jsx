import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  Lock,
  RotateCcw,
  Trophy,
  Check,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GAMES_CATALOG, buildLevelsForGame } from '../services/mockData';
import StatusBadge from '../components/StatusBadge';
import AgeGroupBadge from '../components/AgeGroupBadge';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Levels.css';

export default function Levels() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { gamesForAgeGroup } = useApp();

  const selectedGame =
    GAMES_CATALOG.find((g) => g.id === gameId) ||
    gamesForAgeGroup[0] ||
    GAMES_CATALOG[0];

  const levels = buildLevelsForGame(selectedGame);
  const progressPct = Math.round(
    (selectedGame.completedLevels / selectedGame.totalLevels) * 100
  );

  return (
    <div className="page-wrapper">
      <div className="container">
        <Link to="/games" className="back-link">
          <ArrowLeft size={16} />
          Back to Games
        </Link>

        <div className="page-header">
          <div className="page-header-copy">
            <span className="page-eyebrow">Board-Game Trail</span>
            <h1 className="page-title">{selectedGame.title}</h1>
            <p className="page-subtitle">
              Start at Level 1. Beat each level to unlock the next hopping tile!
            </p>
          </div>
          <AgeGroupBadge ageGroupId={selectedGame.ageGroup} />
        </div>

        <div className="game-selector-row" aria-label="Switch game">
          {gamesForAgeGroup.map((game) => (
            <button
              key={game.id}
              type="button"
              className={`age-filter-pill${game.id === selectedGame.id ? ' active' : ''}`}
              onClick={() => navigate(`/games/${game.id}/levels`)}
            >
              {game.title}
            </button>
          ))}
        </div>

        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '0.75rem',
            }}
          >
            <div>
              <strong style={{ fontSize: '1.08rem', fontFamily: 'var(--font-display)' }}>
                Trail Progress
              </strong>
              <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                {selectedGame.completedLevels} of {selectedGame.totalLevels} levels
                completed ·{' '}
                <span className="tabular-nums" style={{ color: '#c2410c' }}>
                  {selectedGame.pointsEarned} pts
                </span>{' '}
                earned
              </p>
            </div>
            <span className="badge badge-success tabular-nums">{progressPct}% Done</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <PlaceholderNotice variant="info" title="Sample lock/unlock states">
          Completed, unlocked, and locked tiles follow the sequential rule using sample
          data. Click any unlocked or completed level to open the Gameplay placeholder.
        </PlaceholderNotice>

        <div className="levels-legend">
          <StatusBadge status="completed" />
          <StatusBadge status="unlocked" />
          <StatusBadge status="locked" />
        </div>

        <div className="level-path">
          {levels.map((level) => (
            <div key={level.levelNumber} className="level-node-row">
              <div className={`level-node-circle ${level.status} tabular-nums`}>
                {level.status === 'completed' ? (
                  <Check size={30} strokeWidth={3.2} />
                ) : level.status === 'locked' ? (
                  <Lock size={23} />
                ) : (
                  level.levelNumber
                )}
              </div>

              <div className={`card level-card ${level.status}`}>
                <div className="level-card-info">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.55rem',
                    }}
                  >
                    <h2 className="card-title">{level.title}</h2>
                    <StatusBadge status={level.status} />
                    {level.status === 'unlocked' && (
                      <span
                        className="badge badge-warning"
                        style={{ animation: 'wiggle 2.2s ease-in-out infinite' }}
                      >
                        <Sparkles size={12} />
                        You’re Here!
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--color-text-secondary)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {level.subtitle}
                  </p>
                  <div className="level-card-meta">
                    <span className="mono" style={{ fontSize: '0.76rem' }}>
                      {level.difficulty.toUpperCase()}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        color: '#b45309',
                      }}
                    >
                      <Trophy size={14} />+{level.sampleReward} pts
                    </span>
                  </div>
                </div>

                <div>
                  {level.status === 'completed' && (
                    <Link
                      to={`/gameplay/${selectedGame.id}/${level.levelNumber}`}
                      className="btn btn-secondary btn-sm"
                    >
                      <RotateCcw size={14} />
                      Replay Shell
                    </Link>
                  )}

                  {level.status === 'unlocked' && (
                    <Link
                      to={`/gameplay/${selectedGame.id}/${level.levelNumber}`}
                      className="btn btn-primary btn-sm"
                    >
                      <Play size={14} />
                      Enter Level
                    </Link>
                  )}

                  {level.status === 'locked' && (
                    <button type="button" className="btn btn-secondary btn-sm" disabled>
                      <Lock size={14} />
                      Locked
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
