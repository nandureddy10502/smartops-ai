import React from 'react';
import { Search, Bell, Calendar } from 'lucide-react';
import './Topbar.css';

const Topbar = () => {
  return (
    <header className="topbar">
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Overview</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Welcome back, Jane. Here's your business summary.</p>
      </div>

      <div className="topbar-actions">
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Search orders, customers, or items..." />
        </div>
        
        <button className="action-btn">
          <Calendar size={18} />
        </button>

        <button className="action-btn">
          <Bell size={18} />
          <span className="badge">3</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
