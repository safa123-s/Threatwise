import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShieldCheck, Trophy, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import LivesIndicator from './LivesIndicator';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/games', label: 'Games' },
  { to: '/levels', label: 'Levels' },
  { to: '/points', label: 'Points' },
  { to: '/threat-detector', label: 'Threat Detector' },
];

export default function Navbar() {
  const { isAuthenticated, user, maxLives, totalPoints } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = (user.fullName || 'TW')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMobileOpen(false)}>
          <div className="brand-mark">
            <ShieldCheck size={20} strokeWidth={2.4} />
          </div>
          <span className="brand-text">
            Threat<span>Wise</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="nav-stat-pill"
                title="Daily remaining lives (preview state)"
              >
                <LivesIndicator current={user.livesRemaining} max={maxLives} compact />
              </Link>
              <Link
                to="/points"
                className="nav-stat-pill"
                title="Total game points (Threat Detector does not award points)"
              >
                <Trophy size={14} color="#d97706" />
                <span className="tabular-nums">{totalPoints} pts</span>
              </Link>
              <Link to="/profile" className="nav-avatar-btn" title="Profile & settings">
                <span className="nav-avatar-circle">{initials}</span>
                <span>Profile</span>
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Log In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}

        {isAuthenticated ? (
          <>
            <NavLink
              to="/profile"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Profile & Settings
            </NavLink>
            <div className="mobile-drawer-stats">
              <div className="nav-stat-pill">
                <LivesIndicator current={user.livesRemaining} max={maxLives} compact />
              </div>
              <div className="nav-stat-pill">
                <Trophy size={14} color="#d97706" />
                <span className="tabular-nums">{totalPoints} pts</span>
              </div>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem' }}>
            <Link
              to="/login"
              className="btn btn-secondary btn-block"
              onClick={() => setMobileOpen(false)}
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="btn btn-primary btn-block"
              onClick={() => setMobileOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
