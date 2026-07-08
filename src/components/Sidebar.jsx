import React from 'react';
import { 
  LayoutDashboard, 
  LineChart, 
  Package, 
  Users, 
  Settings,
  Sparkles,
  LogOut
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Sparkles size={20} />
        </div>
        <h2>Smart<span className="text-gradient">Ops</span> AI</h2>
      </div>

      <nav className="nav-links">
        <div className="nav-item active">
          <LayoutDashboard />
          <span>Dashboard</span>
        </div>
        <div className="nav-item">
          <LineChart />
          <span>Analytics</span>
        </div>
        <div className="nav-item">
          <Package />
          <span>Inventory</span>
        </div>
        <div className="nav-item">
          <Users />
          <span>Customers</span>
        </div>
        <div className="nav-item">
          <Settings />
          <span>Settings</span>
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">
            <span role="img" aria-label="user">👤</span>
          </div>
          <div className="user-info">
            <h4>Jane Doe</h4>
            <p>Store Manager</p>
          </div>
          <button style={{ background: 'transparent', marginLeft: 'auto', color: 'var(--text-muted)' }}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
