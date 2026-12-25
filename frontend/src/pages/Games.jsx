import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Layers,
  Trophy,
  ArrowRight,
  Compass,
  Search,
  Shield,
  HeartHandshake,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AGE_GROUPS, GAMES_CATALOG } from '../services/mockData';
import PlaceholderNotice from '../components/PlaceholderNotice';
import './Games.css';

const AGE_ICONS = { Compass, Search, Shield, HeartHandshake };

const PASTEL_BANNERS = [
  '#ffd43b',
  '#bae6fd',
  '#fbcfe8',
  '#bbf7d0',
  '#fed7aa',
  '#e9d5ff',
];

export default function Games() {
  const { user, updateAgeGroup } = useApp();
  const [selectedAge, setSelectedAge] = useState(user.ageGroup);

  const visibleGames = GAMES_CATALOG.filter((game) => game.ageGroup === selectedAge);
  const activeGroup = AGE_GROUPS.find((g) => g.id === selectedAge) || AGE_GROUPS[2];
  const ActiveIcon = AGE_ICONS[activeGroup.icon] || Shield;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <div className="page-header-copy">
            <span className="page-eyebrow">Game Arcade</span>
            <h1 className="page-title">Cybersecurity Games</h1>
            <p className="page-subtitle">
              Tap an age group below to explore all four playful game worlds!
            </p>
          </div>
          {selectedAge !== user.ageGroup && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => updateAgeGroup(selectedAge)}
            >
              Set as My Profile Age Group
            </button>
          )}
        </div>

        <div className="age-filter-bar" role="tablist" aria-label="Filter games by age group">
          {AGE_GROUPS.map((group) => {
            const Icon = AGE_ICONS[group.icon] || Shield;
            const isSelected = selectedAge === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`age-filter-pill${isSelected ? ' active' : ''}`}
                onClick={() => setSelectedAge(group.id)}
              >
                <Icon size={16} />
                {group.shortLabel}
              </button>
            );
          })}
        </div>

        <div
          className="card"
          style={{
            marginBottom: '1.35rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            background: activeGroup.bgVar,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '15px',
                display: 'grid',
                placeItems: 'center',
                background: '#ffffff',
                color: '#1e1b18',
                border: '2.5px solid #1e1b18',
                boxShadow: '3px 3px 0 #1e1b18',
              }}
            >
              <ActiveIcon size={25} />
            </div>
            <div>
              <h2 className="card-title">
                Ages {activeGroup.label}: {activeGroup.style}
              </h2>
              <p className="card-description" style={{ fontSize: '0.9rem' }}>
                {activeGroup.description}
              </p>
            </div>
          </div>
          <span className="badge badge-warning mono">{activeGroup.stubComponent}</span>
        </div>

        <PlaceholderNotice variant="info" title="Game catalog placeholder">
          These cards show the UI layout. Your team will build the actual playable game
          challenges inside <code>src/games/</code> next.
        </PlaceholderNotice>

        <div className="grid-3" style={{ marginTop: '1.5rem' }}>
          {visibleGames.map((game, index) => {
            const pct = Math.round((game.completedLevels / game.totalLevels) * 100);
            const bannerColor = PASTEL_BANNERS[index % PASTEL_BANNERS.length];
            return (
              <article key={game.id} className="card game-card card-interactive">
                <div className="game-card-banner" style={{ background: bannerColor }}>
                  <ActiveIcon size={108} className="game-banner-watermark" aria-hidden="true" />
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    <span className="badge" style={{ background: '#ffffff' }}>
                      {game.category}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        background: '#1e1b18',
                        color: '#ffd43b',
                        padding: '0.22rem 0.55rem',
                        borderRadius: '999px',
                      }}
                    >
                      AGE {game.ageGroup}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: '1.38rem',
                      fontWeight: 700,
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {game.title}
                  </h3>
                </div>

                <div className="game-card-body">
                  <p className="card-description" style={{ fontSize: '0.9rem' }}>
                    {game.summary}
                  </p>

                  <div className="game-meta-row">
                    <span>
                      <Layers size={15} />
                      {game.totalLevels} Levels
                    </span>
                    <span>
                      <Clock size={15} />
                      {game.estimatedTime}
                    </span>
                    <span>
                      <Trophy size={15} color="#d97706" />
                      <strong className="tabular-nums">{game.pointsEarned}</strong> /{' '}
                      {game.maxPoints}
                    </span>
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span>Progress (sample)</span>
                      <span className="tabular-nums">
                        {game.completedLevels}/{game.totalLevels} ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <div className="game-card-footer">
                    <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                      LVL 1 → {game.totalLevels}
                    </span>
                    <Link
                      to={`/games/${game.id}/levels`}
                      className="btn btn-primary btn-sm"
                    >
                      View Levels
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
