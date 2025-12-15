import React from 'react';
import { orgConfig } from '../data/config.jsx';
import LinkCard from '../components/LinkCard';

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="profile-section">
        <img src={orgConfig.avatar} alt="Logo" className="avatar" />
        <h1>{orgConfig.name}</h1>
        <p>{orgConfig.description}</p>
      </div>

      <div className="links-section">
        {orgConfig.links.map((link) => (
          <LinkCard key={link.id} link={link} />
        ))}
      </div>
      
      <footer className="footer">
        © {new Date().getFullYear()} {orgConfig.name}
      </footer>
    </div>
  );
};

export default LandingPage;