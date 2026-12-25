import { createContext, useContext, useMemo, useState } from 'react';
import {
  DEFAULT_USER,
  GAMES_CATALOG,
  MAX_DAILY_LIVES,
  AGE_GROUPS,
} from '../services/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Demo user starts signed in as a preview so the team can browse all 11 pages
  // immediately. Login / Signup update this state in-memory (no backend yet).
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [user, setUser] = useState(DEFAULT_USER);
  const [preferences, setPreferences] = useState({
    soundEffects: true,
    emailTips: false,
    highContrastText: false,
  });

  // Games filtered by active age group
  const gamesForAgeGroup = useMemo(
    () => GAMES_CATALOG.filter((game) => game.ageGroup === user.ageGroup),
    [user.ageGroup]
  );

  // Sample total points computed from the user's visible age group games
  const totalPoints = useMemo(
    () => gamesForAgeGroup.reduce((sum, game) => sum + game.pointsEarned, 0),
    [gamesForAgeGroup]
  );

  const totalCompletedLevels = useMemo(
    () => gamesForAgeGroup.reduce((sum, game) => sum + game.completedLevels, 0),
    [gamesForAgeGroup]
  );

  const totalLevelsCount = useMemo(
    () => gamesForAgeGroup.reduce((sum, game) => sum + game.totalLevels, 0),
    [gamesForAgeGroup]
  );

  const currentAgeGroupInfo = useMemo(
    () => AGE_GROUPS.find((g) => g.id === user.ageGroup) || AGE_GROUPS[2],
    [user.ageGroup]
  );

  function loginMock({ email }) {
    setUser((prev) => ({
      ...prev,
      email: email || prev.email,
      fullName: email
        ? email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase())
        : prev.fullName,
    }));
    setIsAuthenticated(true);
    setIsDemoMode(true);
  }

  function signupMock({ fullName, email, ageGroup }) {
    setUser({
      fullName: fullName || 'New Player',
      username: (fullName || 'player').toLowerCase().replace(/\s+/g, '_'),
      email: email || 'player@example.com',
      ageGroup: ageGroup || '18-59',
      joinedDate: 'December 2026',
      livesRemaining: MAX_DAILY_LIVES,
      livesResetNote: 'Policy pending team decision (midnight vs. 24-hour reset)',
    });
    setIsAuthenticated(true);
    setIsDemoMode(true);
  }

  function logoutMock() {
    setIsAuthenticated(false);
  }

  function updateAgeGroup(ageGroup) {
    setUser((prev) => ({ ...prev, ageGroup }));
  }

  function updateProfile(partial) {
    setUser((prev) => ({ ...prev, ...partial }));
  }

  function togglePreference(key) {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const value = {
    isAuthenticated,
    isDemoMode,
    user,
    maxLives: MAX_DAILY_LIVES,
    currentAgeGroupInfo,
    gamesForAgeGroup,
    allGames: GAMES_CATALOG,
    totalPoints,
    totalCompletedLevels,
    totalLevelsCount,
    preferences,
    loginMock,
    signupMock,
    logoutMock,
    updateAgeGroup,
    updateProfile,
    togglePreference,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return ctx;
}
