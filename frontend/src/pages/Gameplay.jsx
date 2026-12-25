import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Trophy, BarChart3, Code2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GAMES_CATALOG } from '../services/mockData';
import { GAME_COMPONENTS_BY_AGE, CyberScenarioPlaceholder } from '../games';
import LivesIndicator from '../components/LivesIndicator';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Gameplay.css';

export default function Gameplay() {
  const { gameId, levelNumber } = useParams();
  const { user, maxLives, gamesForAgeGroup } = useApp();

  const game =
    GAMES_CATALOG.find((g) => g.id === gameId) ||
    gamesForAgeGroup[0] ||
    GAMES_CATALOG[0];

  const activeLevel = Number(levelNumber) || Math.min(game.completedLevels + 1, game.totalLevels);
  const StubComponent = GAME_COMPONENTS_BY_AGE[game.ageGroup] || CyberScenarioPlaceholder;

  return (
    <div className="page-wrapper">
      <div className="container">
        <Link to={`/games/${game.id}/levels`} className="back-link">
          <ArrowLeft size={16} />
          Back to {game.title} Levels
        </Link>

        {/* HUD Shell */}
        <div className="card">
          <div className="gameplay-topbar">
            <div>
              <span className="page-eyebrow">Gameplay UI Shell</span>
              <h1 className="page-title" style={{ fontSize: '1.5rem' }}>
                {game.title} — Level {activeLevel}
              </h1>
            </div>

            <div className="gameplay-hud">
              <div className="hud-pill" title="Daily lives (backend logic pending)">
                <LivesIndicator current={user.livesRemaining} max={maxLives} />
              </div>
              <div className="hud-pill">
                <Trophy size={15} color="#d97706" />
                <span className="tabular-nums">Score: — pts</span>
              </div>
              <div className="hud-pill">
                <Code2 size={15} color="#1d4ed8" />
                <span>Placeholder Mode</span>
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                color: 'var(--color-text-muted)',
                marginBottom: '0.35rem',
              }}
            >
              <span>Level Challenge Progress (UI shell)</span>
              <span className="tabular-nums">0 / — challenges</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: '0%' }} />
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.15rem' }}>
          <PlaceholderNotice variant="warning" title="No game functionality built yet">
            Per your team plan, this page is intentionally a frontend shell only. Add
            your interactive questions, choices, scoring, and life-deduction logic inside{' '}
            <code>frontend/src/games/</code>.
          </PlaceholderNotice>
        </div>

        {/* Empty Placeholder Stage */}
        <section className="gameplay-stage" aria-label="Game module placeholder area">
          <StubComponent gameTitle={game.title} levelNumber={activeLevel} />
        </section>

        {/* Bottom Navigation Controls */}
        <div className="card gameplay-footer-bar">
          <Link to={`/games/${game.id}/levels`} className="btn btn-secondary">
            <ArrowLeft size={16} />
            Exit to Levels
          </Link>

          <Link
            to={`/results/${game.id}/${activeLevel}`}
            className="btn btn-primary"
          >
            <BarChart3 size={16} />
            Preview Results Screen (UI Only)
          </Link>
        </div>
      </div>
    </div>
  );
}
