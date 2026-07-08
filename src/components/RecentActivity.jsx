import React from 'react';
import './RecentActivity.css';

const orders = [
  { id: '#ORD-7352', customer: 'Alex Johnson', initials: 'AJ', date: 'Oct 24, 2026', amount: '$124.50', status: 'Completed' },
  { id: '#ORD-7351', customer: 'Sarah Williams', initials: 'SW', date: 'Oct 24, 2026', amount: '$34.00', status: 'Pending' },
  { id: '#ORD-7350', customer: 'Michael Chen', initials: 'MC', date: 'Oct 23, 2026', amount: '$256.90', status: 'Completed' },
  { id: '#ORD-7349', customer: 'Emma Davis', initials: 'ED', date: 'Oct 23, 2026', amount: '$89.00', status: 'Cancelled' },
  { id: '#ORD-7348', customer: 'James Wilson', initials: 'JW', date: 'Oct 22, 2026', amount: '$412.00', status: 'Completed' },
];

const getStatusClass = (status) => {
  switch(status) {
    case 'Completed': return 'status-completed';
    case 'Pending': return 'status-pending';
    case 'Cancelled': return 'status-cancelled';
    default: return '';
  }
};

const RecentActivity = () => {
  return (
    <div className="recent-activity-container glass-panel">
      <div className="activity-header">
        <h3>Recent Operations</h3>
      </div>
      
      <div className="activity-table-wrapper">
        <table className="activity-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td style={{ fontWeight: 500 }}>{order.id}</td>
                <td>
                  <div className="customer-cell">
                    <div className="customer-avatar">{order.initials}</div>
                    <span>{order.customer}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{order.date}</td>
                <td style={{ fontWeight: 600 }}>{order.amount}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivity;
