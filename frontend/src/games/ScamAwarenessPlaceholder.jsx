import { HeartHandshake } from 'lucide-react';

/**
 * Placeholder stub for Ages 60+: Simple Scam-Awareness Games.
 * Team: Build your clear, accessible scam-awareness UI inside this file later.
 */
export default function ScamAwarenessPlaceholder({ gameTitle, levelNumber }) {
  return (
    <div className="gameplay-stub-box" style={{ '--stub-accent': 'var(--age-seniors)' }}>
      <div className="gameplay-stub-icon" style={{ background: 'var(--age-seniors-bg)', color: 'var(--age-seniors)' }}>
        <HeartHandshake size={32} />
      </div>
      <span className="badge" style={{ background: 'var(--age-seniors-bg)', color: 'var(--age-seniors)' }}>
        Ages 60+ · Simple Scam-Awareness Stub
      </span>
      <h2>{gameTitle} — Level {levelNumber}</h2>
      <p>
        This is a placeholder canvas for the accessible scam-awareness game module.
        Large-text prompts, calm explanations, and simple yes/no safety checks will be
        implemented here inside <code>src/games/ScamAwarenessPlaceholder.jsx</code>.
      </p>
      <div className="gameplay-stub-slots">
        <div className="stub-slot">Large-Print Scenario Card Slot</div>
        <div className="stub-slot">Key Tip / Hint Slot</div>
        <div className="stub-slot">Simple Safety Choice Slot</div>
      </div>
    </div>
  );
}
