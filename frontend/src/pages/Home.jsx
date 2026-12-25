import { Link } from 'react-router-dom';
import {
  Gamepad2,
  ScanSearch,
  Compass,
  Search,
  Shield,
  HeartHandshake,
  MessageSquareWarning,
  Link2,
  QrCode,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Heart,
  KeyRound,
  Lock,
  Star,
  Zap,
} from 'lucide-react';
import { AGE_GROUPS, MAX_DAILY_LIVES } from '../services/mockData';
import './Home.css';

const AGE_ICONS = {
  Compass,
  Search,
  Shield,
  HeartHandshake,
};

const AGE_BG = {
  '6-12': '#e9d5ff',
  '13-17': '#bae6fd',
  '18-59': '#fed7aa',
  '60+': '#99f6e4',
};

const FLOW_STEPS = [
  {
    num: '1',
    bg: '#ffd43b',
    title: 'Pick Your Age World',
    text: 'Sign up once so games match your age group right away.',
  },
  {
    num: '2',
    bg: '#38bdf8',
    title: 'Start at Level 1',
    text: 'Beat a level to pop open the next one on your map.',
  },
  {
    num: '3',
    bg: '#fb7185',
    title: 'Guard Your 5 Lives',
    text: 'Earn points only from games while watching daily lives.',
  },
  {
    num: '4',
    bg: '#4ade80',
    title: 'Scan Any Suspicion',
    text: 'Check messages, URLs, and QR codes anytime for free.',
  },
];

const MARQUEE_ITEMS = [
  'PLAY SAFE',
  'LEVEL UP',
  'SPOT SCAMS',
  'CHECK LINKS',
  'SCAN QR CODES',
  '5 LIVES DAILY',
  '4 AGE WORLDS',
  'ZERO BORING LECTURES',
];

export default function Home() {
  return (
    <div>
      {/* Playful Hero */}
      <section className="hero">
        {/* Drifting doodle stickers */}
        <div className="bg-sticker bg-sticker-1" aria-hidden="true">
          <Star size={34} fill="#ffd43b" color="#1e1b18" strokeWidth={2.2} />
        </div>
        <div className="bg-sticker bg-sticker-2" aria-hidden="true">
          <KeyRound size={32} color="#1e1b18" fill="#38bdf8" strokeWidth={2.2} />
        </div>
        <div className="bg-sticker bg-sticker-3" aria-hidden="true">
          <Zap size={32} fill="#ff6b4a" color="#1e1b18" strokeWidth={2.2} />
        </div>

        <div className="container hero-grid">
          <div>
            <span className="hero-sticker-tag">
              <Sparkles size={15} />
              Online safety, minus the snooze!
            </span>

            <h1 className="hero-title">
              Outsmart scams.{' '}
              <span className="hero-highlight">Play games.</span>{' '}
              Stay{' '}
              <span className="hero-highlight hero-highlight-coral">ThreatWise!</span>
            </h1>

            <p className="hero-desc">
              Jump into age-based cybersecurity adventures and keep handy threat-check
              tools in your pocket for sketchy messages, weird links, and mystery QR
              codes.
            </p>

            <div className="hero-cta">
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                Let’s Play!
                <ArrowRight size={19} />
              </Link>
              <Link to="/threat-detector" className="btn btn-teal btn-lg">
                <ScanSearch size={19} />
                Threat Detector
              </Link>
            </div>

            <div className="hero-stats-strip">
              <div className="hero-mini-chip">
                <Gamepad2 size={18} color="#7e22ce" />4 Age Worlds
              </div>
              <div className="hero-mini-chip">
                <Heart size={18} fill="#fb7185" color="#1e1b18" />
                {MAX_DAILY_LIVES} Lives / Day
              </div>
              <div className="hero-mini-chip">
                <Lock size={18} color="#0284c7" />3 Detector Tools
              </div>
            </div>
          </div>

          {/* Animated Mascot & Floating Sticker Stage */}
          <div className="mascot-stage" aria-label="ThreatWise mascot card">
            <div className="mascot-sunburst" aria-hidden="true" />

            <div className="mascot-card">
              {/* Cute SVG Shield Buddy with blinking eyes */}
              <svg
                className="mascot-face"
                width="126"
                height="136"
                viewBox="0 0 120 130"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M60 6L108 24V60C108 92 86 112 60 124C34 112 12 92 12 60V24L60 6Z"
                  fill="#ffd43b"
                  stroke="#1e1b18"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M60 18L96 31V59C96 84 79 100 60 110C41 100 24 84 24 59V31L60 18Z"
                  fill="#fff3b0"
                />
                {/* Blinking eyes */}
                <circle className="mascot-eye" cx="44" cy="58" r="7" fill="#1e1b18" />
                <circle className="mascot-eye" cx="76" cy="58" r="7" fill="#1e1b18" />
                <circle cx="46.5" cy="55.5" r="2.2" fill="#ffffff" />
                <circle cx="78.5" cy="55.5" r="2.2" fill="#ffffff" />
                {/* Rosy cheeks */}
                <ellipse cx="33" cy="70" rx="6" ry="3.5" fill="#fb7185" opacity="0.65" />
                <ellipse cx="87" cy="70" rx="6" ry="3.5" fill="#fb7185" opacity="0.65" />
                {/* Friendly smile */}
                <path
                  d="M46 73C51 82 69 82 74 73"
                  stroke="#1e1b18"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {/* Little crown star */}
                <circle cx="60" cy="30" r="6" fill="#ff6b4a" stroke="#1e1b18" strokeWidth="3" />
              </svg>
              <span className="mascot-caption">Shieldy says hi!</span>
              <span className="mascot-sub">Ready for Level 1?</span>
            </div>

            <Link to="/threat-detector?tab=message" className="sticker-float sf-1">
              <MessageSquareWarning size={17} />
              SMS Check
            </Link>
            <Link to="/levels" className="sticker-float sf-2">
              <Star size={17} fill="#ffd43b" />
              Level Up!
            </Link>
            <Link to="/threat-detector?tab=url" className="sticker-float sf-3">
              <Link2 size={17} />
              Fake URLs
            </Link>
            <Link to="/threat-detector?tab=qr" className="sticker-float sf-4">
              <QrCode size={17} />
              QR Scan
            </Link>
          </div>
        </div>
      </section>

      {/* Moving Ticker Tape */}
      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '2.2rem' }}>
              {item}
              <span className="marquee-dot">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* Two Core Components */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <span className="page-eyebrow">What’s Inside</span>
            <h2>Two awesome halves, one fun hub</h2>
            <p>
              No dull lecture pages. No giant admin panels. Just games that teach and
              tools that help.
            </p>
          </div>

          <div className="grid-2">
            <div className="card card-interactive pillar-card pillar-card-games">
              <div className="pillar-icon" style={{ background: '#ff6b4a', color: '#ffffff' }}>
                <Gamepad2 size={28} />
              </div>
              <span className="badge badge-warning" style={{ marginBottom: '0.6rem' }}>
                Play &amp; Earn Points
              </span>
              <h3 className="card-title" style={{ fontSize: '1.45rem' }}>
                Cybersecurity Games
              </h3>
              <p className="card-description" style={{ marginTop: '0.45rem' }}>
                Games built for your exact age group with bite-sized levels, daily hearts,
                and shiny point totals.
              </p>
              <ul className="pillar-list">
                <li>
                  <CheckCircle2 size={18} color="#15803d" />
                  Start at Level 1 and unlock the next tile as you go
                </li>
                <li>
                  <CheckCircle2 size={18} color="#15803d" />
                  See total points and game-by-game breakdowns
                </li>
                <li>
                  <CheckCircle2 size={18} color="#15803d" />
                  5 daily lives shared across your games
                </li>
              </ul>
              <Link to="/games" className="btn btn-primary btn-sm">
                Browse Games
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="card card-interactive pillar-card pillar-card-detector">
              <div className="pillar-icon" style={{ background: '#38bdf8', color: '#1e1b18' }}>
                <ScanSearch size={28} />
              </div>
              <span className="badge badge-teal" style={{ marginBottom: '0.6rem' }}>
                Separate Safety Kit
              </span>
              <h3 className="card-title" style={{ fontSize: '1.45rem' }}>
                Threat Detector
              </h3>
              <p className="card-description" style={{ marginTop: '0.45rem' }}>
                Three quick checkers for scam texts, suspicious URLs, and mystery QR codes
                — totally separate from points and lives.
              </p>
              <ul className="pillar-list">
                <li>
                  <CheckCircle2 size={18} color="#0f766e" />
                  Scam Message, Fake URL &amp; Fake QR Code tools
                </li>
                <li>
                  <CheckCircle2 size={18} color="#0f766e" />
                  Always honest when checks can’t guarantee safety
                </li>
                <li>
                  <CheckCircle2 size={18} color="#0f766e" />
                  Uses 0 lives &amp; awards 0 points
                </li>
              </ul>
              <Link to="/threat-detector" className="btn btn-teal btn-sm">
                Open Detector
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Age Worlds */}
      <section className="home-section home-section-alt">
        <div className="container">
          <div className="section-header">
            <span className="page-eyebrow">Pick Your Squad</span>
            <h2>Four playful age-based worlds</h2>
            <p>
              Everyone learns best in their own style — hover a card to give it a little
              pop!
            </p>
          </div>

          <div className="grid-4">
            {AGE_GROUPS.map((group) => {
              const Icon = AGE_ICONS[group.icon] || Shield;
              return (
                <Link to="/games" key={group.id} className="card age-card">
                  <div className="age-card-top" style={{ background: AGE_BG[group.id] }}>
                    <div className="age-card-icon">
                      <Icon size={23} />
                    </div>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        background: '#ffffff',
                        border: '2px solid #1e1b18',
                        borderRadius: '999px',
                        padding: '0.2rem 0.58rem',
                      }}
                    >
                      {group.label}
                    </span>
                  </div>
                  <div className="age-card-body">
                    <h3 className="card-title">{group.style}</h3>
                    <p className="card-description" style={{ fontSize: '0.88rem' }}>
                      {group.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Steps + CTA */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <span className="page-eyebrow">How It Works</span>
            <h2>Four easy steps to cyber-smart habits</h2>
          </div>

          <div className="flow-grid" style={{ marginBottom: '3.25rem' }}>
            {FLOW_STEPS.map((step) => (
              <div key={step.num} className="flow-step card-interactive">
                <div className="flow-num" style={{ background: step.bg }}>
                  {step.num}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <div className="home-cta-banner">
            <div>
              <h2>Ready to tour all 11 pages?</h2>
              <p>
                Jump into the Dashboard, click through the bouncy Level Map, preview the
                Results celebration, and check out the Threat Detector tabs.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/signup" className="btn btn-teal btn-lg">
                Join ThreatWise
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-secondary btn-lg">
                Log In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
