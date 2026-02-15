import React from 'react';

function SummaryCard({ icon, title, count }) {
  return (
    <div className="card summary-card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{count} items</p>
    </div>
  );
}

export default SummaryCard;