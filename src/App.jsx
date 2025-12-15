import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminPage from './pages/AdminPage';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* The Default route creates the QR Code */}
        <Route path="/" element={<AdminPage />} />
        
        {/* The /connect route is what customers see */}
        <Route path="/connect" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}

export default App;