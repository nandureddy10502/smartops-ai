import React from 'react';
import { Sparkles, ArrowRight, TrendingUp, AlertTriangle } from 'lucide-react';
import './AIInsightsPanel.css';

const AIInsightsPanel = () => {
  const insights = [
    {
      id: 1,
      type: 'urgent',
      title: 'Inventory Alert',
      content: <>Low stock detected for <strong>Wireless Noise-Cancelling Headphones</strong>. Current run rate suggests depletion in 3 days.</>,
      action: 'Reorder 50 units (Recommended)',
      icon: AlertTriangle
    },
    {
      id: 2,
      type: 'opportunity',
      title: 'Sales Opportunity',
      content: <>Search queries for <strong>"Smart Home Hubs"</strong> have increased by 45% this week. Consider running a weekend promotion.</>,
      action: 'Set up promotion',
      icon: TrendingUp
    }
  ];

  return (
    <div className="ai-insights-panel glass-panel">
      <div className="ai-header">
        <div className="ai-icon-pulse">
          <Sparkles size={16} />
        </div>
        <div>
          <h3 className="text-gradient">SmartOps Copilot</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Active and analyzing...</p>
        </div>
      </div>

      <div className="insight-list">
        {insights.map((insight) => (
          <div key={insight.id} className="insight-item">
            <div className="insight-meta">
              <span className={`insight-badge ${insight.type === 'urgent' ? 'badge-urgent' : 'badge-opportunity'}`}>
                {insight.type}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <insight.icon size={14} />
                {insight.title}
              </span>
            </div>
            <p className="insight-text">
              {insight.content}
            </p>
            <button className="insight-action">
              {insight.action} <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsightsPanel;
