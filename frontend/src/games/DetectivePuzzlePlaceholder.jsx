import { Search } from 'lucide-react';

/**
 * Placeholder stub for Ages 13–17: Detective Games & Puzzles.
 * Team: Build your detective clue & puzzle logic inside this file later.
 */
export default function DetectivePuzzlePlaceholder({ gameTitle, levelNumber }) {
  return (
    <div className="gameplay-stub-box" style={{ '--stub-accent': 'var(--age-teens)' }}>
      <div className="gameplay-stub-icon" style={{ background: 'var(--age-teens-bg)', color: 'var(--age-teens)' }}>
        <Search size={32} />
      </div>
      <span className="badge" style={{ background: 'var(--age-teens-bg)', color: 'var(--age-teens)' }}>
        Ages 13–17 · Detective Game & Puzzle Stub
      </span>
      <h2>{gameTitle} — Level {levelNumber}</h2>
      <p>
        This is a placeholder canvas for the detective & puzzle game module.
        Clue cards, evidence inspection, and puzzle verification will be
        implemented here inside <code>src/games/DetectivePuzzlePlaceholder.jsx</code>.
      </p>
      <div className="gameplay-stub-slots">
        <div className="stub-slot">Case File / Evidence Slot</div>
        <div className="stub-slot">Clue Inspection Board Slot</div>
        <div className="stub-slot">Answer / Solve Controls Slot</div>
      </div>
    </div>
  );
}
