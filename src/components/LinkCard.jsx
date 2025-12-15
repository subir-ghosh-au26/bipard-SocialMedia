import React from 'react';

const LinkCard = ({ link }) => {
  return (
    <a 
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="link-card"
      style={{ borderLeft: `5px solid ${link.color}` }}
    >
      <span className="icon" style={{ color: link.color }}>{link.icon}</span>
      <span className="label">{link.label}</span>
    </a>
  );
};

export default LinkCard;