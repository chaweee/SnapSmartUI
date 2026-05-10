import React, { useState, useMemo, useCallback } from 'react';
import SearchInput from '../components/SearchInput';
import Pagination from '../components/Pagination';
import useLocalStorage from '../hooks/useLocalStorage';
import { ACTIVITY_ACTIONS } from '../constants';
import './AdminActivityLog.css';

const ITEMS_PER_PAGE = 15;

// Initial mock activity logs
const INITIAL_LOGS = [
  { id: 1, user: 'Admin User', action: 'Login', target: 'System', timestamp: '2024-06-15 2:30 PM', status: 'Success', ip: '192.168.1.1' },
  { id: 2, user: 'Admin User', action: 'Create', target: 'Booking #123 - Juan dela Cruz', timestamp: '2024-06-15 2:25 PM', status: 'Success', ip: '192.168.1.1' },
  { id: 3, user: 'Maria Santos', action: 'Register', target: 'New Account', timestamp: '2024-06-15 2:20 PM', status: 'Success', ip: '192.168.1.50' },
  { id: 4, user: 'Admin User', action: 'Update', target: 'Client #45 - Ana Garcia', timestamp: '2024-06-15 2:15 PM', status: 'Success', ip: '192.168.1.1' },
  { id: 5, user: 'John Smith', action: 'Login Failed', target: 'System', timestamp: '2024-06-15 2:10 PM', status: 'Failed', ip: '192.168.1.25', error: 'Invalid password' },
  { id: 6, user: 'Admin User', action: 'Delete', target: 'Gallery #12 - Wedding Photos', timestamp: '2024-06-15 2:05 PM', status: 'Success', ip: '192.168.1.1' },
  { id: 7, user: 'Maria Santos', action: 'Upload', target: 'Gallery Photos - Birthday Party', timestamp: '2024-06-15 2:00 PM', status: 'Success', ip: '192.168.1.50' },
  { id: 8, user: 'Admin User', action: 'Export', target: 'Financial Report - June 2024', timestamp: '2024-06-15 1:55 PM', status: 'Success', ip: '192.168.1.1' },
  { id: 9, user: 'Jane Doe', action: 'Login', target: 'System', timestamp: '2024-06-15 1:50 PM', status: 'Success', ip: '192.168.1.30' },
  { id: 10, user: 'Admin User', action: 'Update', target: 'Settings - Notification Preferences', timestamp: '2024-06-15 1:45 PM', status: 'Success', ip: '192.168.1.1' },
  { id: 11, user: 'Carlos Reyes', action: 'Register', target: 'New Account', timestamp: '2024-06-15 1:40 PM', status: 'Success', ip: '192.168.1.75' },
  { id: 12, user: 'Admin User', action: 'Create', target: 'Schedule - Corporate Event', timestamp: '2024-06-15 1:35 PM', status: 'Success', ip: '192.168.1.1' },
];

const AdminActivityLog = () => {
  const [logs, setLogs] = useLocalStorage('snapsmart_activity_logs', INITIAL_LOGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Filtered logs
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchesSearch = searchTerm === '' || 
        log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.target.toLowerCase().includes(searchTerm.toLowerCase());
      
      const actionMatch = actionFilter === 'All' || log.action.includes(actionFilter);
      const statusMatch = statusFilter === 'All' || log.status === statusFilter;
      
      return matchesSearch && actionMatch && statusMatch;
    });
  }, [logs, searchTerm, actionFilter, statusFilter]);

  // Paginated logs
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredLogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLogs, currentPage]);

  const totalPages = useMemo(() => Math.ceil(filteredLogs.length / ITEMS_PER_PAGE), [filteredLogs.length]);

  // Statistics
  const stats = useMemo(() => ({
    total: logs.length,
    successful: logs.filter(l => l.status === 'Success').length,
    failed: logs.filter(l => l.status === 'Failed').length,
    successRate: logs.length > 0 
      ? Math.round((logs.filter(l => l.status === 'Success').length / logs.length) * 100) 
      : 0,
  }), [logs]);

  // Handlers
  const handleExportLog = useCallback(() => {
    const csvContent = [
      ['Timestamp', 'User', 'Action', 'Target', 'Status', 'IP Address', 'Error'].join(','),
      ...filteredLogs.map(log => [
        log.timestamp,
        log.user,
        log.action,
        `"${log.target}"`,
        log.status,
        log.ip,
        log.error ? `"${log.error}"` : ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `activity-log-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }, [filteredLogs]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const getActionIcon = useCallback((action) => {
    if (action.includes('Login')) return action.includes('Failed') ? '🔒' : '🔐';
    if (action.includes('Create')) return '✨';
    if (action.includes('Update')) return '✏️';
    if (action.includes('Delete')) return '🗑️';
    if (action.includes('Upload')) return '⬆️';
    if (action.includes('Download') || action.includes('Export')) return '⬇️';
    if (action.includes('Register')) return '👤';
    if (action.includes('Logout')) return '🚪';
    return '📋';
  }, []);

  const formatRelativeTime = useCallback((dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return dateString;
  }, []);

  return (
    <div className="admin-activity-log">
      <div className="page-header">
        <div>
          <h1>Activity Log</h1>
          <p>View system activities and user actions</p>
        </div>
        <button className="btn-primary" onClick={handleExportLog}>
          📥 Export Log
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="activity-stats">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Activities</span>
        </div>
        <div className="stat-card success">
          <span className="stat-value">{stats.successful}</span>
          <span className="stat-label">Successful</span>
        </div>
        <div className="stat-card failed">
          <span className="stat-value">{stats.failed}</span>
          <span className="stat-label">Failed</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.successRate}%</span>
          <span className="stat-label">Success Rate</span>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="search-wrapper">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by user or target..."
          />
        </div>
        
        <div className="filter-group">
          <label>Action:</label>
          <select 
            value={actionFilter} 
            onChange={(e) => { setActionFilter(e.target.value); setCurrentPage(1); }}
            aria-label="Filter by action"
          >
            <option value="All">All Actions</option>
            <option value="Login">Login</option>
            <option value="Logout">Logout</option>
            <option value="Create">Create</option>
            <option value="Update">Update</option>
            <option value="Delete">Delete</option>
            <option value="Upload">Upload</option>
            <option value="Download">Download</option>
            <option value="Register">Register</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select 
            value={statusFilter} 
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="activity-container">
        <div className="activity-timeline">
          {paginatedLogs.map((log, idx) => (
            <div 
              key={log.id} 
              className={`activity-item ${log.status === 'Failed' ? 'failed' : ''}`}
            >
              <div className="timeline-marker">
                <span className="marker-icon">{getActionIcon(log.action)}</span>
              </div>
              <div className="activity-card">
                <div className="activity-header">
                  <div className="activity-info">
                    <h4>{log.action}</h4>
                    <p className="target">{log.target}</p>
                  </div>
                  <span className={`status-badge ${log.status.toLowerCase()}`}>
                    {log.status}
                  </span>
                </div>
                <div className="activity-footer">
                  <span className="user">👤 {log.user}</span>
                  <span className="timestamp">🕐 {formatRelativeTime(log.timestamp)}</span>
                  {log.ip && <span className="ip">🌐 {log.ip}</span>}
                </div>
                {log.error && (
                  <div className="error-message">
                    <span>⚠️ Error: {log.error}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
          {paginatedLogs.length === 0 && (
            <div className="no-activity">
              <span className="no-activity-icon">📋</span>
              <p>No activity logs found</p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredLogs.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}
    </div>
  );
};

export default AdminActivityLog;