import { Shield } from 'lucide-react';

/**
 * Placeholder stub for Ages 18–59: Realistic Cybersecurity Scenarios.
 * Team: Build your scenario decision engine inside this file later.
 */
export default function CyberScenarioPlaceholder({ gameTitle, levelNumber }) {
  return (
    <div className="gameplay-stub-box" style={{ '--stub-accent': 'var(--age-adults)' }}>
      <div className="gameplay-stub-icon" style={{ background: 'var(--age-adults-bg)', color: 'var(--age-adults)' }}>
        <Shield size={32} />
      </div>
      <span className="badge" style={{ background: 'var(--age-adults-bg)', color: 'var(--age-adults)' }}>
        Ages 18–59 · Realistic Scenario Stub
      </span>
      <h2>{gameTitle} — Level {levelNumber}</h2>
      <p>
        This is a placeholder canvas for the realistic cybersecurity scenario module.
        Simulated emails, payment alerts, and response decisions will be
        implemented here inside <code>src/games/CyberScenarioPlaceholder.jsx</code>.
      </p>
      <div className="gameplay-stub-slots">
        <div className="stub-slot">Simulated Inbox / Prompt Slot</div>
        <div className="stub-slot">Inspection Details Slot</div>
        <div className="stub-slot">Action Decision Panel Slot</div>
      </div>
    </div>
  );
}
