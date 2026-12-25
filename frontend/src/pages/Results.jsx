import { Link, useParams } from 'react-router-dom';
import {
  Trophy,
  Unlock,
  RotateCcw,
  ArrowRight,
  Layers,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GAMES_CATALOG } from '../services/mockData';
import LivesIndicator from '../components/LivesIndicator';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Results.css';

export default function Results() {
  const { gameId, levelNumber } = useParams();
  const { user, maxLives, gamesForAgeGroup } = useApp();

  const game =
    GAMES_CATALOG.find((g) => g.id === gameId) ||
    gamesForAgeGroup[0] ||
    GAMES_CATALOG[0];

  const completedLevel = Number(levelNumber) || Math.max(game.completedLevels, 1);
  const nextLevel = completedLevel < game.totalLevels ? completedLevel + 1 : null;

  return (
    <div className="page-wrapper">
      <div className="container results-wrapper">
        <div style={{ marginBottom: '1.25rem' }}>
          <PlaceholderNotice variant="info" title="Sample results preview">
            These figures are static UI placeholders demonstrating the post-level summary
            screen. Real results will be saved to the <code>Game_Results</code> table
            after game logic and backend APIs are built.
          </PlaceholderNotice>
        </div>

        <div className="card results-hero-card">
          <div className="results-trophy">
            <Trophy size={34} />
          </div>
          <span className="badge badge-success">Level Results Preview</span>
          <h1 className="page-title" style={{ marginTop: '0.6rem' }}>
            {game.title} — Level {completedLevel}
          </h1>
          <p className="page-subtitle" style={{ margin: '0.4rem auto 0', maxWidth: '480px' }}>
            Sample layout displaying earned points, accuracy summary, and next-level
            unlock feedback.
          </p>

          <div className="results-stats-grid">
            <div className="results-stat-box">
              <small>Points Earned (Sample)</small>
              <strong className="tabular-nums" style={{ color: '#d97706' }}>
                +125 pts
              </strong>
            </div>
            <div className="results-stat-box">
              <small>Accuracy (Sample)</small>
              <strong className="tabular-nums" style={{ color: 'var(--color-primary)' }}>
                90%
              </strong>
            </div>
            <div className="results-stat-box">
              <small>Daily Lives Remaining</small>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.3rem' }}>
                <LivesIndicator current={user.livesRemaining} max={maxLives} />
              </div>
            </div>
          </div>

          {nextLevel ? (
            <div className="unlock-banner">
              <Unlock size={18} />
              Level {nextLevel} unlock banner preview (sequential progression rule)
            </div>
          ) : (
            <div className="unlock-banner">
              <Trophy size={18} />
              Final level completion banner preview
            </div>
          )}

          <div className="results-actions">
            <Link
              to={`/gameplay/${game.id}/${completedLevel}`}
              className="btn btn-secondary"
            >
              <RotateCcw size={16} />
              Replay Level
            </Link>
            {nextLevel && (
              <Link
                to={`/gameplay/${game.id}/${nextLevel}`}
                className="btn btn-primary"
              >
                Next Level Shell
                <ArrowRight size={16} />
              </Link>
            )}
            <Link to={`/games/${game.id}/levels`} className="btn btn-secondary">
              <Layers size={16} />
              Back to Levels
            </Link>
            <Link to="/points" className="btn btn-ghost">
              <Award size={16} />
              View Points
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
