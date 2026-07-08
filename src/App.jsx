import React from 'react';
import { DollarSign, ShoppingBag, Users, Activity } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import MetricCard from './components/MetricCard';
import AIInsightsPanel from './components/AIInsightsPanel';
import SalesChart from './components/SalesChart';
import RecentActivity from './components/RecentActivity';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Topbar />
        
        <div className="dashboard-grid">
          {/* Top Row: Metrics */}
          <MetricCard 
            title="Total Revenue" 
            value="$24,590" 
            trend="+12.5%" 
            isPositive={true} 
            icon={DollarSign} 
            color="#6366f1" 
          />
          <MetricCard 
            title="Total Orders" 
            value="1,245" 
            trend="+8.2%" 
            isPositive={true} 
            icon={ShoppingBag} 
            color="#10b981" 
          />
          <MetricCard 
            title="Active Customers" 
            value="892" 
            trend="-2.4%" 
            isPositive={false} 
            icon={Users} 
            color="#f59e0b" 
          />
          <MetricCard 
            title="Conversion Rate" 
            value="3.24%" 
            trend="+1.1%" 
            isPositive={true} 
            icon={Activity} 
            color="#8b5cf6" 
          />

          {/* Middle Row: AI Insights & Chart */}
          <AIInsightsPanel />
          <SalesChart />

          {/* Bottom Row: Recent Activity */}
          <RecentActivity />
        </div>
      </main>
    </div>
  );
}

export default App;
