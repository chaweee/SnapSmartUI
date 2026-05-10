import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import useLocalStorage from '../hooks/useLocalStorage';
import { formatCurrency } from '../constants';
import './AdminSchedules.css';

const STATUS_CONFIG = {
  Pending: { color: '#f59e0b', icon: '⏱' },
  Completed: { color: '#10b981', icon: '✓' },
  Cancelled: { color: '#ef4444', icon: '✕' },
};

const PAYMENT_STATUS_CONFIG = {
  'Paid': { color: '#10b981' },
  'Partially Paid': { color: '#f59e0b' },
  'Pending': { color: '#6b7280' },
  'Overdue': { color: '#ef4444' },
};

// Updated mock events strictly for May 2026 to match your screenshot constraints
const INITIAL_EVENTS = [
  { id: 1, event: 'Maria Wedding', client: 'Maria Santos', date: '2026-05-15', time: '10:00 AM', photographer: 'John Smith', status: 'Confirmed', location: 'Grand Ballroom', duration: '8 hours', guests: 250, package: 'Royal - ₱30,000', totalPrice: 30000, paidAmount: 15000, dueAmount: 15000, paymentDate: '2026-05-10', paymentStatus: 'Partially Paid', paymentMethod: 'Card', notes: 'VIP client' },
  { id: 2, event: 'John Birthday', client: 'John Doe', date: '2026-05-10', time: '2:00 PM', photographer: 'Jane Doe', status: 'Pending', location: 'Community Hall', duration: '4 hours', guests: 60, package: 'Memories - ₱3,500', totalPrice: 3500, paidAmount: 0, dueAmount: 3500, paymentDate: '2026-05-10', paymentStatus: 'Pending', paymentMethod: 'GCash', notes: '' },
  { id: 3, event: 'Anna Corporate', client: 'Ana Garcia', date: '2026-05-05', time: '9:00 AM', photographer: 'John Smith', status: 'Completed', location: 'Office Building', duration: '6 hours', guests: 150, package: 'Classic - ₱8,500', totalPrice: 8500, paidAmount: 8500, dueAmount: 0, paymentDate: '2026-05-01', paymentStatus: 'Paid', paymentMethod: 'Cash', notes: 'Annual corporate event' },
  { id: 4, event: 'Robert Graduation', client: 'Roberto Santos', date: '2026-05-22', time: '3:00 PM', photographer: 'Jane Doe', status: 'Completed', location: 'University', duration: '3 hours', guests: 500, package: 'Elegance - ₱15,000', totalPrice: 15000, paidAmount: 15000, dueAmount: 0, paymentDate: '2026-05-18', paymentStatus: 'Paid', paymentMethod: 'Card', notes: '' },
  { id: 5, event: 'Elena Portrait', client: 'Elena Lopez', date: '2026-05-28', time: '11:00 AM', photographer: 'John Smith', status: 'Confirmed', location: 'Studio A', duration: '2 hours', guests: 1, package: 'Memories - ₱3,500', totalPrice: 3500, paidAmount: 3500, dueAmount: 0, paymentDate: '2026-05-20', paymentStatus: 'Paid', paymentMethod: 'GCash', notes: 'Family portrait session' },
  { id: 6, event: 'Tech Conference', client: 'Tech Corp', date: '2026-05-10', time: '8:00 AM', photographer: 'Jane Doe', status: 'Completed', location: 'Convention Center', duration: '10 hours', guests: 1000, package: 'Royal - ₱30,000', totalPrice: 30000, paidAmount: 15000, dueAmount: 15000, paymentDate: '2026-05-15', paymentStatus: 'Partially Paid', paymentMethod: 'Card', notes: 'Large corporate event' },
];

const AdminSchedules = () => {
  const { addToast } = useToast();
  
  const [events, setEvents] = useLocalStorage('snapsmart_events_v2', INITIAL_EVENTS);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Calendar helpers
  const getDaysInMonth = useCallback((date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  }, []);

  const getFirstDayOfMonth = useCallback((date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  }, []);

  const formatDateString = useCallback((day) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  }, [currentDate]);

  const getEventsForDate = useCallback((day) => {
    const dateStr = formatDateString(day);
    return events.filter(e => e.date === dateStr);
  }, [events, formatDateString]);

  // Navigation
  const previousMonth = useCallback(() => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setSelectedDate(null);
  }, [currentDate]);

  const nextMonth = useCallback(() => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDate(null);
  }, [currentDate]);

  // Build calendar days
  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [currentDate, getDaysInMonth, getFirstDayOfMonth]);

  // Selected date events
  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  // Statistics
  const stats = useMemo(() => ({
    total: events.length,
    completed: events.filter(e => e.status === 'Completed').length,
    pending: events.filter(e => e.status === 'Pending').length,
    totalRevenue: events.filter(e => e.status === 'Completed').reduce((sum, e) => sum + e.totalPrice, 0),
  }), [events]);

  // Handlers
  const handleDelete = useCallback((event) => {
    setEventToDelete(event);
    setShowDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (eventToDelete) {
      setEvents(prev => prev.filter(e => e.id !== eventToDelete.id));
      addToast('Event deleted successfully', 'success');
      setEventToDelete(null);
      setShowDeleteDialog(false);
    }
  }, [eventToDelete, setEvents, addToast]);

  const handleStatusChange = useCallback((eventId, newStatus) => {
    setEvents(prev => prev.map(e => 
      e.id === eventId ? { ...e, status: newStatus } : e
    ));
    addToast('Event status updated', 'info');
  }, [setEvents, addToast]);

  const getStatusColor = useCallback((status) => {
    return STATUS_CONFIG[status]?.color || '#6b7280';
  }, []);

  const getStatusIcon = useCallback((status) => {
    return STATUS_CONFIG[status]?.icon || '•';
  }, []);

  const getPaymentStatusStyle = useCallback((status) => {
    const config = PAYMENT_STATUS_CONFIG[status] || PAYMENT_STATUS_CONFIG.Pending;
    return { color: config.color };
  }, []);

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="admin-schedules-calendar">
      <div className="page-header">
        <div>
          <h1>📅 Schedule Calendar</h1>
          <p>Click on any date to view booked events</p>
        </div>
        <button className="btn-primary">+ Add Event</button>
      </div>

      {/* Statistics */}
      <div className="schedule-stats">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Events</span>
        </div>
        <div className="stat-card confirmed">
          <span className="stat-value">{stats.confirmed}</span>
          <span className="stat-label">Confirmed</span>
        </div>
        <div className="stat-card completed">
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card pending">
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{formatCurrency(stats.totalRevenue)}</span>
          <span className="stat-label">Total Revenue</span>
        </div>
      </div>

      <div className="calendar-container">
        {/* Calendar */}
        <div className="calendar-section">
          {/* Month Navigation */}
          <div className="month-navigation">
            <button onClick={previousMonth} className="nav-btn">← Previous</button>
            <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
            <button onClick={nextMonth} className="nav-btn">Next →</button>
          </div>

          {/* Calendar Grid */}
          <div className="calendar-grid">
            <div className="day-headers">
              {dayNames.map(day => (
                <div key={day} className="day-header">{day}</div>
              ))}
            </div>

            <div className="calendar-days">
              {calendarDays.map((day, index) => {
                const dayEvents = day ? getEventsForDate(day) : [];
                const isSelected = selectedDate === day;
                const isToday = day === new Date().getDate() && 
                                currentDate.getMonth() === new Date().getMonth() && 
                                currentDate.getFullYear() === new Date().getFullYear();

                return (
                  <div
                    key={index}
                    className={`calendar-day ${!day ? 'empty' : ''} ${isSelected ? 'selected' : ''} ${dayEvents.length > 0 ? 'has-events' : ''} ${isToday ? 'today' : ''}`}
                    onClick={() => day && setSelectedDate(day)}
                    role="button"
                    aria-label={day ? `${monthNames[currentDate.getMonth()]} ${day}, ${currentDate.getFullYear()}` : 'Empty'}
                    tabIndex={day ? 0 : -1}
                  >
                    {day && (
                      <>
                        <div className="day-number">{day}</div>
                        {isToday && <span className="today-indicator">●</span>}
                        <div className="event-list">
                          {dayEvents.slice(0, 2).map((evt, i) => (
                            <div
                              key={i}
                              className="event-name-item"
                              style={{ borderLeftColor: getStatusColor(evt.status) }}
                              title={evt.event}
                            >
                              {evt.event}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="more-events">+{dayEvents.length - 2} more</div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="calendar-legend">
            <div className="legend-item">
              <div className="legend-dot" style={{ backgroundColor: '#3b82f6' }}></div>
              <span>Confirmed</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ backgroundColor: '#f59e0b' }}></div>
              <span>Pending</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ backgroundColor: '#10b981' }}></div>
              <span>Completed</span>
            </div>
          </div>
        </div>

        {/* Event Details Panel */}
        <div className="event-details-panel">
          {selectedDate ? (
            <>
              <div className="panel-header">
                <h3>
                  {dayNames[new Date(currentDate.getFullYear(), currentDate.getMonth(), selectedDate).getDay()]} - 
                  {monthNames[currentDate.getMonth()]} {selectedDate}, {currentDate.getFullYear()}
                </h3>
                <button className="close-btn" onClick={() => setSelectedDate(null)}>✕</button>
              </div>

              {selectedDateEvents.length > 0 ? (
                <div className="events-list">
                  {selectedDateEvents.map(event => (
                    <div key={event.id} className="event-card">
                      <div className="event-header">
                        <h4>{event.event}</h4>
                        <span className="status-badge" style={{ backgroundColor: getStatusColor(event.status) }}>
                          {getStatusIcon(event.status)} {event.status}
                        </span>
                      </div>

                      <div className="event-details">
                        <div className="detail-row">
                          <span className="label">👤 Client:</span>
                          <span className="value">{event.client}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">🕒 Time:</span>
                          <span className="value">{event.time}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">📍 Location:</span>
                          <span className="value">{event.location}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">📷 Photographer:</span>
                          <span className="value">{event.photographer}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">⏱ Duration:</span>
                          <span className="value">{event.duration}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">👥 Guests:</span>
                          <span className="value">{event.guests}</span>
                        </div>
                        <div className="detail-row">
                          <span className="label">📦 Package:</span>
                          <span className="value package">{event.package}</span>
                        </div>

                        {/* Payment Section */}
                        <div className="payment-divider"></div>
                        <div className="payment-section">
                          <div className="payment-title">💳 Payment Details</div>
                          
                          <div className="detail-row">
                            <span className="label">Total Price:</span>
                            <span className="value price">{formatCurrency(event.totalPrice)}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Paid Amount:</span>
                            <span className="value paid">{formatCurrency(event.paidAmount)}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Due Amount:</span>
                            <span className="value due">{formatCurrency(event.dueAmount)}</span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Payment Status:</span>
                            <span className={`payment-status ${event.paymentStatus.toLowerCase().replace(' ', '-')}`} style={getPaymentStatusStyle(event.paymentStatus)}>
                              {event.paymentStatus}
                            </span>
                          </div>
                          <div className="detail-row">
                            <span className="label">Payment Due:</span>
                            <span className="value">{event.paymentDate}</span>
                          </div>
                        </div>

                        {event.notes && (
                          <div className="event-notes">
                            <strong>Notes:</strong> {event.notes}
                          </div>
                        )}
                      </div>

                      <div className="event-actions">
                        <select 
                          value={event.status}
                          onChange={(e) => handleStatusChange(event.id, e.target.value)}
                          className="status-select"
                        >
                          {Object.keys(STATUS_CONFIG).map(status => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                        <button className="btn-edit">✏️ Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(event)}>🗑️ Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-events">
                  <p>No events scheduled for this date</p>
                  <button className="btn-add-event">+ Add Event</button>
                </div>
              )}
            </>
          ) : (
            <div className="panel-placeholder">
              <p>👈 Select a date to view events</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Event"
        message={`Are you sure you want to delete "${eventToDelete?.event}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default AdminSchedules;