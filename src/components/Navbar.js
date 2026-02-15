import React from 'react';
import { Link }  from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">Campus Service Portal</h1>
        <ul className="navbar-menu">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/lost-found">Lost & Found</Link></li>
          <li><Link to="/complaints">Complaints</Link></li>
          <li><Link to="/volunteers">Volunteers</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;