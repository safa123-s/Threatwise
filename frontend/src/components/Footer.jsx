import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <Link to="/" className="brand">
              <div className="brand-mark">
                <ShieldCheck size={20} strokeWidth={2.4} />
              </div>
              <span className="brand-text">
                Threat<span>Wise</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              A cybersecurity awareness platform combining age-based interactive games with
              independent threat detection tools.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/games">Games</Link>
              </li>
              <li>
                <Link to="/levels">Levels</Link>
              </li>
              <li>
                <Link to="/points">Points</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Tools & Flow</h4>
            <ul className="footer-list">
              <li>
                <Link to="/threat-detector">Threat Detector</Link>
              </li>
              <li>
                <Link to="/gameplay">Gameplay Shell</Link>
              </li>
              <li>
                <Link to="/results">Results Preview</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Account</h4>
            <ul className="footer-list">
              <li>
                <Link to="/login">Log In</Link>
              </li>
              <li>
                <Link to="/signup">Sign Up</Link>
              </li>
              <li>
                <Link to="/profile">Profile & Settings</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>ThreatWise © 2026 — Frontend Prototype</span>
          <span>
            Game & threat detection logic are intentionally not yet implemented.
          </span>
        </div>
      </div>
    </footer>
  );
}
