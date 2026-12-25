/**
 * ThreatWise API Service (Placeholder Stubs)
 * ---------------------------------------------------------------------------
 * Ready for future integration with the Python Flask backend + MySQL database.
 * None of these functions execute real network calls yet.
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiEndpoints = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    signup: `${API_BASE_URL}/auth/signup`,
    logout: `${API_BASE_URL}/auth/logout`,
    profile: `${API_BASE_URL}/users/me`,
  },
  games: {
    list: `${API_BASE_URL}/games`,
    levels: (gameId) => `${API_BASE_URL}/games/${gameId}/levels`,
    submitResult: (gameId, levelNumber) =>
      `${API_BASE_URL}/games/${gameId}/levels/${levelNumber}/results`,
  },
  progress: {
    dashboard: `${API_BASE_URL}/progress/dashboard`,
    points: `${API_BASE_URL}/progress/points`,
    lives: `${API_BASE_URL}/progress/lives`,
  },
  detector: {
    message: `${API_BASE_URL}/detector/message`,
    url: `${API_BASE_URL}/detector/url`,
    qr: `${API_BASE_URL}/detector/qr`,
  },
};

// Placeholder notice helper for unimplemented backend calls
export function notConnectedResponse(featureName) {
  return {
    connected: false,
    message: `${featureName} is currently a frontend placeholder. Connect the Flask backend to enable this action.`,
  };
}
