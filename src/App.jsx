import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminPage from './pages/AdminPage';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminPage />} />      
        <Route path="/connect" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}

export default App;