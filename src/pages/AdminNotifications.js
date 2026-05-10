import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import SearchInput from '../components/SearchInput';
import Pagination from '../components/Pagination';
import useLocalStorage from '../hooks/useLocalStorage';
import { NOTIFICATION_TYPES, formatCurrency } from '../constants';
import './AdminNotifications.css';

const ITEMS_PER_PAGE = 10;

// Initial mock notifications
const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'New Booking Inquiry', message: 'Juan dela Cruz requested a wedding photography booking for June 15, 2024', type: 'booking', date: '2024-06-15 2:30 PM', read: false },
  { id: 2, title: 'Payment Received', message: `Payment of ${formatCurrency(3000)} received from Maria Santos for Birthday Party booking`, type: 'payment', date: '2024-06-15 2:20 PM', read: false },
  { id: 3, title: 'Gallery Uploaded', message: 'New photos uploaded for Wedding - Juan dela Cruz (245 photos)', type: 'gallery', date: '2024-06-15 1:45 PM', read: true },
  { id: 4, title: 'Client Review', message: 'Ana Garcia left a 5-star review: "Amazing service! Highly recommended!"', type: 'review', date: '2024-06-15 1:30 PM', read: true },
  { id: 5, title: 'Schedule Reminder', message: 'Reminder: Corporate Event tomorrow at 9:00 AM at Office Building', type: 'schedule', date: '2024-06-14 6:00 PM', read: true },
  { id: 6, title: 'New Booking Inquiry', message: 'Sofía Reyes requested a product shoot booking for June 20, 2024', type: 'booking', date: '2024-06-14 4:15 PM', read: false },
  { id: 7, title: 'Payment Pending', message: 'Down payment pending for Roberto Santos - Graduation booking', type: 'payment', date: '2024-06-14 3:00 PM', read: false },
  { id: 8, title: 'Schedule Conflict', message: 'Warning: Double booking detected for June 25, 2024', type: 'schedule', date: '2024-06-14 2:30 PM', read: true },
];

const AdminNotifications = () => {
  const { addToast } = useToast();
  
  const [notifications, setNotifications] = useLocalStorage('snapsmart_notifications', INITIAL_NOTIFICATIONS);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [showSendForm, setShowSendForm] = useState(false);
  const [newNotification, setNewNotification] = useState({
    title: '',
    message: '',
    type: 'booking',
  });

  // Filtered notifications
  const filteredNotifications = useMemo(() => {
    return notifications.filter(notif => {
      const matchesSearch = searchTerm === '' || 
        notif.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notif.message.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = typeFilter === 'All' || notif.type === typeFilter;
      const matchesStatus = statusFilter === 'All' || 
        (statusFilter === 'Read' && notif.read) || 
        (statusFilter === 'Unread' && !notif.read);
      
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [notifications, searchTerm, typeFilter, statusFilter]);

  // Paginated notifications
  const paginatedNotifications = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredNotifications.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredNotifications, currentPage]);

  const totalPages = useMemo(() => Math.ceil(filteredNotifications.length / ITEMS_PER_PAGE), [filteredNotifications.length]);

  // Statistics
  const stats = useMemo(() => ({
    total: notifications.length,
    unread: notifications.filter(n => !n.read).length,
    read: notifications.filter(n => n.read).length,
  }), [notifications]);

  // Handlers
  const handleMarkAsRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  }, [setNotifications]);

  const handleMarkAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'success');
  }, [setNotifications, addToast]);

  const handleDeleteNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    addToast('Notification deleted', 'info');
  }, [setNotifications, addToast]);

  const handleSendNotification = useCallback(() => {
    if (!newNotification.title || !newNotification.message) {
      addToast('Please fill in all fields', 'error');
      return;
    }

    const notification = {
      id: Date.now(),
      ...newNotification,
      date: new Date().toLocaleString('en-US', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      read: false,
    };

    setNotifications(prev => [notification, ...prev]);
    setNewNotification({ title: '', message: '', type: 'booking' });
    setShowSendForm(false);
    addToast('Notification sent successfully!', 'success');
  }, [newNotification, setNotifications, addToast]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const getNotificationIcon = useCallback((type) => {
    const config = NOTIFICATION_TYPES[type.toUpperCase()];
    return config?.icon || '📢';
  }, []);

  const getNotificationColor = useCallback((type) => {
    const config = NOTIFICATION_TYPES[type.toUpperCase()];
    return config?.color || '#6b7280';
  }, []);

  const getNotificationLabel = useCallback((type) => {
    const config = NOTIFICATION_TYPES[type.toUpperCase()];
    return config?.label || type;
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
    <div className="admin-notifications">
      <div className="page-header">
        <div>
          <h1>Notifications</h1>
          <p>View and manage system notifications</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn-secondary" 
            onClick={handleMarkAllAsRead}
            disabled={stats.unread === 0}
          >
            Mark All Read
          </button>
          <button 
            className="btn-primary" 
            onClick={() => setShowSendForm(!showSendForm)}
          >
            {showSendForm ? '✕ Cancel' : '+ Send Notification'}
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="notification-stats">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Notifications</span>
        </div>
        <div className="stat-card unread">
          <span className="stat-value">{stats.unread}</span>
          <span className="stat-label">Unread</span>
        </div>
        <div className="stat-card read">
          <span className="stat-value">{stats.read}</span>
          <span className="stat-label">Read</span>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="search-wrapper">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search notifications..."
          />
        </div>
        
        <div className="filter-group">
          <label>Type:</label>
          <select 
            value={typeFilter} 
            onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
            aria-label="Filter by type"
          >
            <option value="All">All Types</option>
            {Object.values(NOTIFICATION_TYPES).map(type => (
              <option key={type.id} value={type.id}>{type.label}</option>
            ))}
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
            <option value="Unread">Unread</option>
            <option value="Read">Read</option>
          </select>
        </div>
      </div>

      {/* Send Notification Form */}
      {showSendForm && (
        <div className="send-form">
          <h3>Send New Notification</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="notif-title">Title *</label>
              <input
                type="text"
                id="notif-title"
                value={newNotification.title}
                onChange={(e) => setNewNotification({...newNotification, title: e.target.value})}
                placeholder="Notification title"
              />
            </div>
            <div className="form-group">
              <label htmlFor="notif-type">Type</label>
              <select
                id="notif-type"
                value={newNotification.type}
                onChange={(e) => setNewNotification({...newNotification, type: e.target.value})}
              >
                {Object.values(NOTIFICATION_TYPES).map(type => (
                  <option key={type.id} value={type.id}>{type.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="notif-message">Message *</label>
            <textarea
              id="notif-message"
              value={newNotification.message}
              onChange={(e) => setNewNotification({...newNotification, message: e.target.value})}
              placeholder="Notification message"
              rows="3"
            />
          </div>
          <button className="btn-primary" onClick={handleSendNotification}>
            Send Notification
          </button>
        </div>
      )}

      {/* Notifications List */}
      <div className="notifications-card">
        <div className="notifications-list">
          {paginatedNotifications.map(notif => (
            <div 
              key={notif.id} 
              className={`notification-item ${!notif.read ? 'unread' : ''}`}
              onClick={() => handleMarkAsRead(notif.id)}
              role="article"
              aria-label={`Notification: ${notif.title}`}
            >
              <div className="notif-icon-wrapper">
                <span 
                  className="notif-icon"
                  style={{ backgroundColor: getNotificationColor(notif.type) }}
                  aria-hidden="true"
                >
                  {getNotificationIcon(notif.type)}
                </span>
              </div>

              <div className="notif-content">
                <div className="notif-header">
                  <h4>{notif.title}</h4>
                  <span className="notif-type-badge">
                    {getNotificationLabel(notif.type)}
                  </span>
                </div>
                <p>{notif.message}</p>
                <div className="notif-meta">
                  <span className="notif-date">
                    🕐 {formatRelativeTime(notif.date)}
                  </span>
                  <span className={`notif-status ${!notif.read ? 'unread' : 'read'}`}>
                    {!notif.read ? '● Unread' : '✓ Read'}
                  </span>
                </div>
              </div>

              <div className="notif-actions">
                <button 
                  className="btn-delete-notif"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteNotification(notif.id);
                  }}
                  aria-label="Delete notification"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          {paginatedNotifications.length === 0 && (
            <div className="no-notifications">
              <span className="no-notif-icon">🔔</span>
              <p>No notifications found</p>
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
          totalItems={filteredNotifications.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}

      {/* Notification Settings */}
      <div className="notif-settings">
        <h2>Notification Settings</h2>
        <div className="settings-grid">
          {Object.values(NOTIFICATION_TYPES).map(type => (
            <div key={type.id} className="setting-item">
              <input type="checkbox" id={`${type.id}-notif`} defaultChecked />
              <label htmlFor={`${type.id}-notif`}>
                <span className="setting-icon">{type.icon}</span>
                <span className="setting-label">{type.label} Notifications</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminNotifications;