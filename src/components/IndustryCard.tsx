import React from 'react';
import './IndustryCard.css';

interface Industry {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface IndustryCardProps {
  industry: Industry;
}

const IndustryCard: React.FC<IndustryCardProps> = ({ industry }) => {
  return (
    <div className="industry-card">
      <div className="industry-icon" style={{ color: industry.color }}>
        {industry.icon}
      </div>
      <h3 className="industry-name">{industry.name}</h3>
      <p className="industry-description">{industry.description}</p>
    </div>
  );
};

export default IndustryCard;
