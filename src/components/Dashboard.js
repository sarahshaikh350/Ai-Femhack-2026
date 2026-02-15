import React from 'react';
import SummaryCard from '../components/SummaryCard';

function Dashboard() {
  // Mock data for summary (in a real app, this would come from state or props)
  const lostItemsCount = 5; // Example
  const complaintsCount = 3;
  const volunteersCount = 7;

  return (
    <div className="dashboard">
      <div className="card welcome-card">
        <h2>Welcome to the Campus Service Portal</h2>
        <p>Manage lost items, submit complaints, and sign up as a volunteer all in one place.</p>
      </div>
      <div className="summary-grid">
        <SummaryCard icon="📦" title="Lost Items" count={lostItemsCount} />
        <SummaryCard icon="📝" title="Complaints" count={complaintsCount} />
        <SummaryCard icon="👥" title="Volunteers" count={volunteersCount} />
      </div>
    </div>
  );
}

export default Dashboard;