import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

// Status color mapping
const STATUS_COLORS = {
  Completed: '#10b981',
  Confirmed: '#3b82f6',
  Pending: '#f59e0b',
  Cancelled: '#ef4444',
};

// Metric card configuration
const METRIC_CARDS = [
  { id: 'totalBookings', label: 'Total Bookings', icon: '📅', color: 'var(--primary)', sublabel: 'This Year' },
  { id: 'completedBookings', label: 'Completed', icon: '✓', color: '#10b981', sublabel: 'Successfully Done' },
  { id: 'pendingBookings', label: 'Pending', icon: '⏳', color: '#f59e0b', sublabel: 'Awaiting Confirmation' },
  { id: 'totalClients', label: 'Total Clients', icon: '👥', color: '#ec4899', sublabel: 'Active & Registered' },
  { id: 'totalRevenue', label: 'Total Revenue', icon: '💰', color: '#06b6d4', sublabel: 'Year-to-Date', isCurrency: true },
  { id: 'upcomingEvents', label: 'Upcoming Events', icon: '📍', color: '#8b5cf6', sublabel: 'Next 30 Days' },
];

// Quick action configuration
const QUICK_ACTIONS = [
  { id: 'newBooking', icon: '📝', label: 'Create New Booking', path: '/admin/bookings' },
  { id: 'newClient', icon: '👤', label: 'Add New Client', path: '/admin/clients' },
  { id: 'downloadReport', icon: '💾', label: 'Download Report', path: '/admin/reports' },
  { id: 'sendNotification', icon: '📧', label: 'Send Notifications', path: '/admin/notifications' },
];

// Tab configuration
const TABS = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'analytics', label: 'Analytics', icon: '📈' },
  { id: 'reports', label: 'Reports', icon: '📄' },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data - in production, this would come from an API
  const [dashboardData] = useState({
    totalBookings: 24,
    completedBookings: 18,
    pendingBookings: 4,
    totalRevenue: 48500,
    totalClients: 35,
    upcomingEvents: 5,
  });

  const [bookingTrends] = useState([
    { month: 'Jan', bookings: 5 },
    { month: 'Feb', bookings: 8 },
    { month: 'Mar', bookings: 6 },
    { month: 'Apr', bookings: 9 },
    { month: 'May', bookings: 7 },
    { month: 'Jun', bookings: 12 },
  ]);

  const [recentBookings] = useState([
    { id: 1, client: 'Juan dela Cruz', service: 'Wedding Photography', date: '2024-06-15', status: 'Confirmed', amount: 8500 },
    { id: 2, client: 'Maria Santos', service: 'Birthday Party', date: '2024-06-12', status: 'Pending', amount: 3500 },
    { id: 3, client: 'Ana Garcia', service: 'Corporate Event', date: '2024-06-10', status: 'Completed', amount: 5000 },
    { id: 4, client: 'Roberto Santos', service: 'Graduation', date: '2024-06-08', status: 'Completed', amount: 4000 },
    { id: 5, client: 'Sofía Reyes', service: 'Product Shoot', date: '2024-06-05', status: 'Completed', amount: 6000 },
  ]);

  const [financialSummary] = useState({
    thisMonth: 12500,
    lastMonth: 10200,
    totalExpenses: 4000,
    netProfit: 8500,
  });

  const [reports] = useState([
    { id: 1, title: 'Monthly Booking Report', generated: '2024-06-01', period: 'June 2024', bookings: 12, revenue: 45000 },
    { id: 2, title: 'Financial Summary', generated: '2024-06-01', period: 'June 2024', bookings: 12, revenue: 45000 },
    { id: 3, title: 'Client Performance Report', generated: '2024-05-31', period: 'May 2024', bookings: 9, revenue: 38500 },
    { id: 4, title: 'Revenue Analysis', generated: '2024-05-30', period: 'May 2024', bookings: 9, revenue: 38500 },
  ]);

  const [analyticsData] = useState({
    avgBookingValue: 3750,
    totalClients: 35,
    repeatClientRate: 42,
    avgRating: 4.8,
  });

  const [performanceMetrics] = useState([
    { name: 'Booking Completion Rate', value: 85, color: '#3b82f6' },
    { name: 'Client Satisfaction', value: 92, color: '#10b981' },
    { name: 'Revenue Growth', value: 68, color: '#f59e0b' },
    { name: 'Service Quality Score', value: 88, color: '#8b5cf6' },
  ]);

  // Memoized calculations for performance
  const maxBookings = useMemo(() => Math.max(...bookingTrends.map(t => t.bookings)), [bookingTrends]);
  
  const monthOverMonthGrowth = useMemo(() => {
    if (financialSummary.lastMonth === 0) return 0;
    return ((financialSummary.thisMonth - financialSummary.lastMonth) / financialSummary.lastMonth * 100).toFixed(1);
  }, [financialSummary.thisMonth, financialSummary.lastMonth]);

  // Callbacks
  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId);
  }, []);

  const getStatusColor = useCallback((status) => {
    return STATUS_COLORS[status] || '#6b7280';
  }, []);

  const handleQuickAction = useCallback((path) => {
    navigate(path);
  }, [navigate]);

  const formatCurrency = useCallback((value) => {
    return `₱${value.toLocaleString()}`;
  }, []);

  // Render metric cards
  const renderMetricCards = () => (
    <section className="metrics-section" aria-label="Key Metrics">
      <div className="metrics-grid">
        {METRIC_CARDS.map((card) => {
          const value = dashboardData[card.id];
          return (
            <div key={card.id} className="metric-card">
              <div className="metric-icon" style={{ backgroundColor: card.color }}>
                <span role="img" aria-label={card.label}>{card.icon}</span>
              </div>
              <div className="metric-content">
                <h3>{card.label}</h3>
                <p className="metric-value">
                  {card.isCurrency ? formatCurrency(value) : value}
                </p>
                <span className="metric-label">{card.sublabel}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  // Render booking trends chart
  const renderBookingChart = () => (
    <section className="trends-section" aria-label="Booking Trends">
      <div className="trends-header">
        <h2>Booking Trends</h2>
      </div>
      <div className="booking-chart">
        <div className="chart-container">
          {bookingTrends.map((trend) => (
            <div key={trend.month} className="chart-bar-wrapper">
              <div className="chart-bar-container">
                <div 
                  className="chart-bar"
                  style={{ height: `${(trend.bookings / maxBookings) * 200}px` }}
                  role="img"
                  aria-label={`${trend.month}: ${trend.bookings} bookings`}
                >
                  <span className="bar-value">{trend.bookings}</span>
                </div>
              </div>
              <span className="chart-label">{trend.month}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Render recent bookings table
  const renderRecentBookings = () => (
    <section className="recent-bookings-section" aria-label="Recent Bookings">
      <div className="bookings-header">
        <h2>Recent Bookings</h2>
        <button 
          className="view-all-link"
          onClick={() => navigate('/admin/bookings')}
          aria-label="View all bookings"
        >
          View All →
        </button>
      </div>
      <div className="bookings-table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th scope="col">Client Name</th>
              <th scope="col">Service Type</th>
              <th scope="col">Date</th>
              <th scope="col">Status</th>
              <th scope="col">Amount</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.map((booking) => (
              <tr key={booking.id}>
                <td className="client-name">{booking.client}</td>
                <td>{booking.service}</td>
                <td>{booking.date}</td>
                <td>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(booking.status) }}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="amount">{formatCurrency(booking.amount)}</td>
                <td>
                  <button 
                    className="action-btn"
                    onClick={() => navigate(`/admin/bookings/${booking.id}`)}
                    aria-label={`View booking for ${booking.client}`}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  // Render quick actions
  const renderQuickActions = () => (
    <section className="quick-actions" aria-label="Quick Actions">
      <div className="actions-header">
        <h2>Quick Actions</h2>
      </div>
      <div className="actions-grid">
        {QUICK_ACTIONS.map((action) => (
          <button 
            key={action.id} 
            className="action-card"
            onClick={() => handleQuickAction(action.path)}
            aria-label={action.label}
          >
            <span className="action-icon">{action.icon}</span>
            <span className="action-text">{action.label}</span>
          </button>
        ))}
      </div>
    </section>
  );

  // Render financial summary
  const renderFinancialSummary = () => (
    <section className="financial-summary" aria-label="Financial Summary">
      <div className="summary-header">
        <h2>Financial Summary</h2>
      </div>
      <div className="financial-grid">
        <div className="financial-card">
          <span className="financial-label">This Month</span>
          <span className="financial-value">{formatCurrency(financialSummary.thisMonth)}</span>
          <span className={`financial-change ${monthOverMonthGrowth >= 0 ? 'positive' : 'negative'}`}>
            {monthOverMonthGrowth >= 0 ? '+' : ''}{monthOverMonthGrowth}% from last month
          </span>
        </div>
        <div className="financial-card">
          <span className="financial-label">Last Month</span>
          <span className="financial-value">{formatCurrency(financialSummary.lastMonth)}</span>
          <span className="financial-change">Previous period</span>
        </div>
        <div className="financial-card">
          <span className="financial-label">Total Expenses</span>
          <span className="financial-value">{formatCurrency(financialSummary.totalExpenses)}</span>
          <span className="financial-change">Equipment & Services</span>
        </div>
        <div className="financial-card profit">
          <span className="financial-label">Net Profit</span>
          <span className="financial-value">{formatCurrency(financialSummary.netProfit)}</span>
          <span className="financial-change">After expenses</span>
        </div>
      </div>
    </section>
  );

  // Render analytics tab content
  const renderAnalyticsTab = () => (
    <>
      <div className="analytics-summary">
        {[
          { icon: '📊', label: 'Average Booking Value', value: formatCurrency(analyticsData.avgBookingValue) },
          { icon: '👥', label: 'Total Clients', value: analyticsData.totalClients },
          { icon: '🔄', label: 'Repeat Client Rate', value: `${analyticsData.repeatClientRate}%` },
          { icon: '⭐', label: 'Average Rating', value: `${analyticsData.avgRating}/5.0` },
        ].map((item, index) => (
          <div key={index} className="analytics-card">
            <span className="analytics-icon">{item.icon}</span>
            <div className="analytics-content">
              <span className="label">{item.label}</span>
              <span className="value">{item.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="performance-section">
        <h2>Performance Metrics</h2>
        <div className="metrics-container">
          {performanceMetrics.map((metric) => (
            <div key={metric.name} className="metric-row">
              <span className="metric-name">{metric.name}</span>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                />
              </div>
              <span className="metric-percentage">{metric.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {renderBookingChart()}
    </>
  );

  // Render reports tab content
  const renderReportsTab = () => (
    <>
      <div className="reports-header">
        <button className="btn-primary">+ Generate Report</button>
      </div>

      <div className="reports-section">
        <h2>Generated Reports</h2>
        <div className="reports-grid">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-icon">📄</div>
              <h3>{report.title}</h3>
              <p className="period">{report.period}</p>
              
              <div className="report-stats">
                <div className="stat">
                  <span className="stat-label">Bookings</span>
                  <span className="stat-value">{report.bookings}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Revenue</span>
                  <span className="stat-value">{formatCurrency(report.revenue)}</span>
                </div>
              </div>

              <p className="generated-date">Generated: {report.generated}</p>
              
              <div className="report-actions">
                <button className="btn-view">👁️ View</button>
                <button className="btn-download">⬇️ Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard & Analytics</h1>
        <p>Your complete business overview and performance metrics</p>
      </div>

      {/* Tab Navigation */}
      <div className="dashboard-tabs" role="tablist">
        {TABS.map((tab) => (
          <button 
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabChange(tab.id)}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tab-${tab.id}`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <div role="tabpanel" id="tab-overview">
            {renderMetricCards()}
            {renderFinancialSummary()}
            {renderBookingChart()}
            {renderRecentBookings()}
            {renderQuickActions()}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div role="tabpanel" id="tab-analytics">
            {renderAnalyticsTab()}
          </div>
        )}

        {activeTab === 'reports' && (
          <div role="tabpanel" id="tab-reports">
            {renderReportsTab()}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;