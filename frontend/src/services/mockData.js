/**
 * ThreatWise Static UI Data (Frontend Preview Only)
 * ---------------------------------------------------------------------------
 * This file provides sample data so all 11 pages can be reviewed and styled
 * before connecting to the Python Flask backend and MySQL database.
 *
 * Notice: NO game questions/logic and NO threat detection logic live here.
 */

export const MAX_DAILY_LIVES = 5;

export const AGE_GROUPS = [
  {
    id: '6-12',
    label: '6–12 Years',
    shortLabel: 'Kids (6–12)',
    style: 'Story-Based Adventures',
    description:
      'Friendly story adventures introducing password safety, kind online behavior, and spotting suspicious strangers.',
    colorVar: 'var(--age-kids)',
    bgVar: 'var(--age-kids-bg)',
    icon: 'Compass',
    stubComponent: 'StoryAdventurePlaceholder',
  },
  {
    id: '13-17',
    label: '13–17 Years',
    shortLabel: 'Teens (13–17)',
    style: 'Detective Games & Puzzles',
    description:
      'Mystery clues and interactive puzzles focused on social media privacy, fake giveaways, and account protection.',
    colorVar: 'var(--age-teens)',
    bgVar: 'var(--age-teens-bg)',
    icon: 'Search',
    stubComponent: 'DetectivePuzzlePlaceholder',
  },
  {
    id: '18-59',
    label: '18–59 Years',
    shortLabel: 'Adults (18–59)',
    style: 'Realistic Cybersecurity Scenarios',
    description:
      'Workplace and everyday digital scenarios covering phishing emails, unsafe links, MFA, and financial scams.',
    colorVar: 'var(--age-adults)',
    bgVar: 'var(--age-adults-bg)',
    icon: 'Shield',
    stubComponent: 'CyberScenarioPlaceholder',
  },
  {
    id: '60+',
    label: '60+ Years',
    shortLabel: 'Seniors (60+)',
    style: 'Simple Scam-Awareness Games',
    description:
      'Clear, easy-to-read awareness exercises about phone calls, bank impersonation messages, and safe browsing habits.',
    colorVar: 'var(--age-seniors)',
    bgVar: 'var(--age-seniors-bg)',
    icon: 'HeartHandshake',
    stubComponent: 'ScamAwarenessPlaceholder',
  },
];

export const GAMES_CATALOG = [
  // 6–12: Story-based adventures
  {
    id: 'cyber-island-quest',
    title: 'Cyber Island Quest',
    ageGroup: '6-12',
    category: 'Story-Based Adventure',
    summary:
      'Placeholder entry for a story-driven adventure teaching young learners how to protect secret passwords.',
    totalLevels: 5,
    completedLevels: 2,
    estimatedTime: '5–10 min / level',
    pointsEarned: 220,
    maxPoints: 500,
    accent: '#7c3aed',
  },
  {
    id: 'safe-buddy-journey',
    title: 'Safe Buddy Journey',
    ageGroup: '6-12',
    category: 'Story-Based Adventure',
    summary:
      'Placeholder entry for a branching tale about friendly online habits and when to ask a trusted adult.',
    totalLevels: 4,
    completedLevels: 0,
    estimatedTime: '5–8 min / level',
    pointsEarned: 0,
    maxPoints: 400,
    accent: '#9333ea',
  },

  // 13–17: Detective games & puzzles
  {
    id: 'inbox-mystery-files',
    title: 'Inbox Mystery Files',
    ageGroup: '13-17',
    category: 'Detective Game & Puzzle',
    summary:
      'Placeholder entry for clue-based detective puzzles examining suspicious DMs, prize offers, and sender clues.',
    totalLevels: 5,
    completedLevels: 2,
    estimatedTime: '8–12 min / level',
    pointsEarned: 280,
    maxPoints: 600,
    accent: '#0284c7',
  },
  {
    id: 'cipher-room-escape',
    title: 'Privacy Room Escape',
    ageGroup: '13-17',
    category: 'Detective Game & Puzzle',
    summary:
      'Placeholder entry for a puzzle-style game covering privacy settings, app permissions, and strong passphrases.',
    totalLevels: 4,
    completedLevels: 1,
    estimatedTime: '10 min / level',
    pointsEarned: 120,
    maxPoints: 450,
    accent: '#0369a1',
  },

  // 18–59: Realistic cybersecurity scenarios
  {
    id: 'phishing-desk-sim',
    title: 'Phishing Desk Simulation',
    ageGroup: '18-59',
    category: 'Realistic Scenario',
    summary:
      'Placeholder entry for realistic email and workplace message simulations to practice safe decision-making.',
    totalLevels: 6,
    completedLevels: 2,
    estimatedTime: '10–15 min / level',
    pointsEarned: 340,
    maxPoints: 800,
    accent: '#1d4ed8',
  },
  {
    id: 'payment-guard-scenarios',
    title: 'Payment Guard Scenarios',
    ageGroup: '18-59',
    category: 'Realistic Scenario',
    summary:
      'Placeholder entry for everyday online shopping, invoice fraud, and fake link awareness scenarios.',
    totalLevels: 5,
    completedLevels: 1,
    estimatedTime: '8–12 min / level',
    pointsEarned: 150,
    maxPoints: 600,
    accent: '#2563eb',
  },
  {
    id: 'account-lockdown',
    title: 'Account Lockdown Challenge',
    ageGroup: '18-59',
    category: 'Realistic Scenario',
    summary:
      'Placeholder entry for multi-factor authentication, public Wi-Fi, and suspicious login alert exercises.',
    totalLevels: 4,
    completedLevels: 0,
    estimatedTime: '8–10 min / level',
    pointsEarned: 0,
    maxPoints: 500,
    accent: '#0f766e',
  },

  // 60+: Simple scam-awareness games
  {
    id: 'calm-call-checker',
    title: 'Phone & Text Scam Check',
    ageGroup: '60+',
    category: 'Simple Scam Awareness',
    summary:
      'Placeholder entry for calm, step-by-step practice recognizing urgent bank calls and unexpected SMS links.',
    totalLevels: 5,
    completedLevels: 1,
    estimatedTime: '5–8 min / level',
    pointsEarned: 140,
    maxPoints: 500,
    accent: '#0d9488',
  },
  {
    id: 'safe-click-basics',
    title: 'Safe Click Basics',
    ageGroup: '60+',
    category: 'Simple Scam Awareness',
    summary:
      'Placeholder entry for large-text, accessible exercises about fake pop-ups and trusted family verification.',
    totalLevels: 4,
    completedLevels: 0,
    estimatedTime: '5–7 min / level',
    pointsEarned: 0,
    maxPoints: 400,
    accent: '#059669',
  },
];

/**
 * Generates level card display items for any game based on its completedLevels count.
 * Enforces the confirmed sequential rule:
 * - Players start from Level 1.
 * - Completed levels are playable for replay.
 * - Only the next level after the last completed one is unlocked.
 * - Later levels remain locked until the previous level is completed.
 */
export function buildLevelsForGame(game) {
  const difficultyLabels = ['Starter', 'Easy', 'Moderate', 'Challenging', 'Advanced', 'Expert'];

  return Array.from({ length: game.totalLevels }, (_, index) => {
    const levelNumber = index + 1;
    let status = 'locked';
    if (levelNumber <= game.completedLevels) {
      status = 'completed';
    } else if (levelNumber === game.completedLevels + 1) {
      status = 'unlocked';
    }

    return {
      levelNumber,
      title: `Level ${levelNumber}`,
      subtitle:
        status === 'completed'
          ? 'Completed (sample state)'
          : status === 'unlocked'
          ? 'Ready to build & play'
          : `Complete Level ${levelNumber - 1} to unlock`,
      difficulty: difficultyLabels[index] || 'Standard',
      status,
      sampleReward: 100 + index * 25,
      sampleScore: status === 'completed' ? 85 + ((index * 7) % 15) : null,
    };
  });
}

export const SAMPLE_ACTIVITY = [
  {
    id: 'act-1',
    title: 'Level 2 completed (Sample UI)',
    detail: 'Phishing Desk Simulation • +125 pts preview',
    when: 'Today',
    type: 'completed',
  },
  {
    id: 'act-2',
    title: 'Level 3 unlocked (Sample UI)',
    detail: 'Phishing Desk Simulation • Sequential progression',
    when: 'Today',
    type: 'unlocked',
  },
  {
    id: 'act-3',
    title: 'Threat Detector reminder',
    detail: 'Independent tool — does not award points or use lives',
    when: 'Info',
    type: 'info',
  },
];

export const DEFAULT_USER = {
  fullName: 'Alex Rivera',
  username: 'alex_rivera',
  email: 'alex.rivera@example.com',
  ageGroup: '18-59',
  joinedDate: 'December 2026',
  livesRemaining: 4,
  livesResetNote: 'Policy pending team decision (midnight vs. 24-hour reset)',
};

export const DATABASE_TABLES_PREVIEW = [
  { name: 'Users', purpose: 'Registration and login details' },
  { name: 'Games', purpose: 'Game catalog and age-group metadata' },
  { name: 'Levels', purpose: 'Game levels and difficulty' },
  { name: 'Questions/Challenges', purpose: 'Game challenges (to be built)' },
  { name: 'User_Progress', purpose: 'Completed and unlocked levels' },
  { name: 'User_Points', purpose: 'Total and game-wise points earned' },
  { name: 'User_Lives', purpose: 'Daily remaining lives (5/day)' },
  { name: 'Game_Results', purpose: 'Performance history and results' },
];
