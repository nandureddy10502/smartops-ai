import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './MetricCard.css';

const MetricCard = ({ title, value, trend, isPositive, icon: Icon, color }) => {
  return (
    <div className="metric-card glass-panel" style={{ gridColumn: 'span 3' }}>
      <div className="metric-header">
        <span>{title}</span>
        <div className="metric-icon" style={{ background: `${color}20`, color: color }}>
          <Icon size={18} />
        </div>
      </div>
      
      <h3 className="metric-value">{value}</h3>
      
      <div className={`metric-trend ${isPositive ? 'trend-up' : 'trend-down'}`}>
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        <span>{trend}</span>
        <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>vs last month</span>
      </div>

      <div className="metric-bg-icon">
        <Icon size={100} style={{ color: color }} />
      </div>
    </div>
  );
};

export default MetricCard;
