import { Compass } from 'lucide-react';

/**
 * Placeholder stub for Ages 6–12: Story-Based Adventures.
 * Team: Build your interactive story gameplay inside this file later.
 */
export default function StoryAdventurePlaceholder({ gameTitle, levelNumber }) {
  return (
    <div className="gameplay-stub-box" style={{ '--stub-accent': 'var(--age-kids)' }}>
      <div className="gameplay-stub-icon" style={{ background: 'var(--age-kids-bg)', color: 'var(--age-kids)' }}>
        <Compass size={32} />
      </div>
      <span className="badge" style={{ background: 'var(--age-kids-bg)', color: 'var(--age-kids)' }}>
        Ages 6–12 · Story-Based Adventure Stub
      </span>
      <h2>{gameTitle} — Level {levelNumber}</h2>
      <p>
        This is a placeholder canvas for the story-based adventure game module.
        Character dialogs, scene choices, and age-friendly storytelling will be
        implemented here inside <code>src/games/StoryAdventurePlaceholder.jsx</code>.
      </p>
      <div className="gameplay-stub-slots">
        <div className="stub-slot">Scene Illustration Slot</div>
        <div className="stub-slot">Character Story Dialogue Slot</div>
        <div className="stub-slot">Choice Buttons Slot</div>
      </div>
    </div>
  );
}
