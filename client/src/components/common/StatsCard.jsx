// src/components/common/StatsCard.jsx
import React from 'react';

const StatsCard = ({ title, value, icon, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-primary text-white',
    warning: 'bg-warning text-dark',
    success: 'bg-success text-white',
    info: 'bg-info text-white'
  };

  return (
    <div className="col-md-4 mb-3">
      <div className={`card ${colorClasses[color]} shadow-sm`}>
        <div className="card-body text-center">
          <div className="mb-2" style={{ fontSize: '2rem' }}>
            {icon}
          </div>
          <h3 className="mb-1">{value}</h3>
          <p className="mb-0 small">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;