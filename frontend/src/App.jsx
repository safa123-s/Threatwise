import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// All 11 ThreatWise pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Games from './pages/Games';
import Levels from './pages/Levels';
import Gameplay from './pages/Gameplay';
import Results from './pages/Results';
import Points from './pages/Points';
import ThreatDetector from './pages/ThreatDetector';
import Profile from './pages/Profile';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* 1. Home */}
              <Route path="/" element={<Home />} />

              {/* 2. Login & 3. Signup */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* 4. Dashboard */}
              <Route path="/dashboard" element={<Dashboard />} />

              {/* 5. Games */}
              <Route path="/games" element={<Games />} />

              {/* 6. Levels */}
              <Route path="/levels" element={<Levels />} />
              <Route path="/games/:gameId/levels" element={<Levels />} />

              {/* 7. Gameplay (UI Shell Only — No Game Logic) */}
              <Route path="/gameplay" element={<Gameplay />} />
              <Route path="/gameplay/:gameId/:levelNumber" element={<Gameplay />} />

              {/* 8. Results */}
              <Route path="/results" element={<Results />} />
              <Route path="/results/:gameId/:levelNumber" element={<Results />} />

              {/* 9. Points */}
              <Route path="/points" element={<Points />} />

              {/* 10. Threat Detector (UI Only — No Detection Logic) */}
              <Route path="/threat-detector" element={<ThreatDetector />} />

              {/* 11. Profile */}
              <Route path="/profile" element={<Profile />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
