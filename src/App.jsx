import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Quests from './pages/Quests';
import Achievements from './pages/Achievements';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

// Placeholder pages for features
const Leaderboard = () => <div className="text-center py-20"><h2 className="text-3xl font-black mb-4">LEADERBOARD</h2><p className="text-text-secondary">See where you stand among the legends.</p></div>;

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/landing" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="quests" element={<Quests />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch-all to landing for non-auth or dashboard for auth */}
          <Route path="*" element={<Landing />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}
