import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import { formatCurrency } from '../constants';
import './AdminReports.css';

const AdminReports = () => {
  const { addToast } = useToast();
  const [dateRange, setDateRange] = useState('thisMonth');
  const [selectedReport, setSelectedReport] = useState('overview');

  // Mock data
  const reportData = useMemo(() => ({
    overview: {
      totalBookings: 24,
      totalRevenue: 48500,
      totalClients: 35,
      avgBookingValue: 3750,
      completionRate: 85,
      customerSatisfaction: 4.8,
    },
    bookings: {
      byStatus: [
        { status: 'Completed', count: 18, percentage: 75 },
        { status: 'Confirmed', count: 4, percentage: 16.7 },
        { status: 'Pending', count: 2, percentage: 8.3 },
      ],
      byService: [
        { service: 'Wedding Photography', count: 8, revenue: 24000 },
        { service: 'Corporate Events', count: 5, revenue: 12500 },
        { service: 'Birthday/Debut', count: 4, revenue: 7000 },
        { service: 'Graduation', count: 3, revenue: 4500 },
        { service: 'Product Shoot', count: 2, revenue: 3500 },
        { service: 'Family Portrait', count: 2, revenue: 2000 },
      ],
    },
    financial: {
      income: 48500,
      expenses: 12000,
      profit: 36500,
      profitMargin: 75.3,
      byMonth: [
        { month: 'Jan', income: 6500, expenses: 1500 },
        { month: 'Feb', income: 8000, expenses: 2000 },
        { month: 'Mar', income: 7500, expenses: 1800 },
        { month: 'Apr', income: 9500, expenses: 2200 },
        { month: 'May', income: 7000, expenses: 1500 },
        { month: 'Jun', income: 10000, expenses: 3000 },
      ],
    },
    clients: {
      newClients: 12,
      returningClients: 8,
      activeClients: 35,
      vipClients: 5,
      bySource: [
        { source: 'Referral', count: 15, percentage: 43 },
        { source: 'Social Media', count: 10, percentage: 29 },
        { source: 'Website', count: 6, percentage: 17 },
        { source: 'Google Search', count: 4, percentage: 11 },
      ],
    },
  }), []);

  const handleExport = useCallback((format) => {
    addToast(`Report exported as ${format.toUpperCase()}`, 'success');
  }, [addToast]);

  const handleGenerateReport = useCallback(() => {
    addToast('Report generated successfully!', 'success');
  }, [addToast]);

  return (
    <div className="admin-reports">
      <div className="page-header">
        <div>
          <h1>📊 Reports & Analytics</h1>
          <p>Comprehensive business insights and performance metrics</p>
        </div>
        <div className="header-actions">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="date-range-select"
          >
            <option value="thisWeek">This Week</option>
            <option value="thisMonth">This Month</option>
            <option value="thisQuarter">This Quarter</option>
            <option value="thisYear">This Year</option>
            <option value="custom">Custom Range</option>
          </select>
          <button className="btn-secondary" onClick={() => handleExport('pdf')}>📄 Export PDF</button>
          <button className="btn-secondary" onClick={() => handleExport('excel')}>📊 Export Excel</button>
          <button className="btn-primary" onClick={handleGenerateReport}>🔄 Generate Report</button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="report-tabs">
        {['overview', 'bookings', 'financial', 'clients'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${selectedReport === tab ? 'active' : ''}`}
            onClick={() => setSelectedReport(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Report Content */}
      <div className="report-content">
        {selectedReport === 'overview' && (
          <>
            <div className="metrics-grid">
              <div className="metric-card">
                <span className="metric-icon">📅</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.overview.totalBookings}</span>
                  <span className="metric-label">Total Bookings</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">💰</span>
                <div className="metric-info">
                  <span className="metric-value">{formatCurrency(reportData.overview.totalRevenue)}</span>
                  <span className="metric-label">Total Revenue</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">👥</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.overview.totalClients}</span>
                  <span className="metric-label">Total Clients</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">📊</span>
                <div className="metric-info">
                  <span className="metric-value">{formatCurrency(reportData.overview.avgBookingValue)}</span>
                  <span className="metric-label">Avg Booking Value</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">✅</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.overview.completionRate}%</span>
                  <span className="metric-label">Completion Rate</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">⭐</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.overview.customerSatisfaction}/5.0</span>
                  <span className="metric-label">Customer Satisfaction</span>
                </div>
              </div>
            </div>

            <div className="charts-section">
              <div className="chart-card">
                <h3>Booking Trends</h3>
                <div className="chart-placeholder">
                  <div className="bar-chart">
                    {[5, 8, 6, 9, 7, 12].map((value, idx) => (
                      <div key={idx} className="bar-item">
                        <div className="bar" style={{ height: `${(value / 12) * 100}%` }}></div>
                        <span className="bar-label">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][idx]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="chart-card">
                <h3>Revenue vs Expenses</h3>
                <div className="chart-placeholder">
                  <div className="bar-chart dual">
                    {reportData.financial.byMonth.map((data, idx) => (
                      <div key={idx} className="bar-item">
                        <div className="bar-group">
                          <div className="bar income" style={{ height: `${(data.income / 10000) * 100}%` }}></div>
                          <div className="bar expense" style={{ height: `${(data.expenses / 3000) * 100}%` }}></div>
                        </div>
                        <span className="bar-label">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="legend">
                    <span><span className="legend-income"></span> Income</span>
                    <span><span className="legend-expense"></span> Expenses</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {selectedReport === 'bookings' && (
          <div className="report-section">
            <div className="section-card">
              <h3>Bookings by Status</h3>
              <div className="data-list">
                {reportData.bookings.byStatus.map((item, idx) => (
                  <div key={idx} className="data-row">
                    <span className="data-label">{item.status}</span>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${item.percentage}%` }}></div>
                    </div>
                    <span className="data-value">{item.count} ({item.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-card">
              <h3>Bookings by Service</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Bookings</th>
                    <th>Revenue</th>
                    <th>% of Total</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.bookings.byService.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.service}</td>
                      <td>{item.count}</td>
                      <td>{formatCurrency(item.revenue)}</td>
                      <td>{((item.revenue / reportData.overview.totalRevenue) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedReport === 'financial' && (
          <div className="report-section">
            <div className="summary-cards">
              <div className="summary-card">
                <span className="label">Total Income</span>
                <span className="value income">{formatCurrency(reportData.financial.income)}</span>
              </div>
              <div className="summary-card">
                <span className="label">Total Expenses</span>
                <span className="value expense">{formatCurrency(reportData.financial.expenses)}</span>
              </div>
              <div className="summary-card">
                <span className="label">Net Profit</span>
                <span className="value profit">{formatCurrency(reportData.financial.profit)}</span>
              </div>
              <div className="summary-card">
                <span className="label">Profit Margin</span>
                <span className="value margin">{reportData.financial.profitMargin}%</span>
              </div>
            </div>

            <div className="section-card">
              <h3>Monthly Financial Breakdown</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Income</th>
                    <th>Expenses</th>
                    <th>Net Profit</th>
                    <th>Margin</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.financial.byMonth.map((data, idx) => {
                    const net = data.income - data.expenses;
                    const margin = ((net / data.income) * 100).toFixed(1);
                    return (
                      <tr key={idx}>
                        <td>{data.month}</td>
                        <td className="income">{formatCurrency(data.income)}</td>
                        <td className="expense">{formatCurrency(data.expenses)}</td>
                        <td className="profit">{formatCurrency(net)}</td>
                        <td>{margin}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedReport === 'clients' && (
          <div className="report-section">
            <div className="metrics-grid">
              <div className="metric-card">
                <span className="metric-icon">🆕</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.clients.newClients}</span>
                  <span className="metric-label">New Clients</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">🔄</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.clients.returningClients}</span>
                  <span className="metric-label">Returning Clients</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">👤</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.clients.activeClients}</span>
                  <span className="metric-label">Active Clients</span>
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-icon">👑</span>
                <div className="metric-info">
                  <span className="metric-value">{reportData.clients.vipClients}</span>
                  <span className="metric-label">VIP Clients</span>
                </div>
              </div>
            </div>

            <div className="section-card">
              <h3>Clients by Source</h3>
              <div className="data-list">
                {reportData.clients.bySource.map((item, idx) => (
                  <div key={idx} className="data-row">
                    <span className="data-label">{item.source}</span>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${item.percentage}%` }}></div>
                    </div>
                    <span className="data-value">{item.count} ({item.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReports;