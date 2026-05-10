import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import SearchInput from '../components/SearchInput';
import Pagination from '../components/Pagination';
import useLocalStorage from '../hooks/useLocalStorage';
import { EVENT_TYPES, PACKAGES, formatCurrency } from '../constants';
import './AdminBookings.css';

// Status configuration
const STATUS_CONFIG = {
  Pending: { color: '#f59e0b', icon: '⏳' },
  Confirmed: { color: '#3b82f6', icon: '✓' },
  Completed: { color: '#10b981', icon: '✓' },
  Cancelled: { color: '#ef4444', icon: '✕' },
};

const ITEMS_PER_PAGE = 10;

// Initial mock data
const INITIAL_BOOKINGS = [
  { id: 1, client: 'Juan dela Cruz', email: 'juan@email.com', phone: '09171234567', service: 'Wedding', date: '2024-06-15', time: '10:00 AM', address: 'Grand Ballroom, Manila', package: 'Royal - ₱30,000', status: 'Confirmed', amount: 30000, downPayment: 15000, notes: 'VIP client' },
  { id: 2, client: 'Maria Santos', email: 'maria@email.com', phone: '09187654321', service: 'Birthday', date: '2024-06-12', time: '2:00 PM', address: 'Community Hall', package: 'Memories - ₱3,500', status: 'Pending', amount: 3500, downPayment: 1000, notes: '' },
  { id: 3, client: 'Ana Garcia', email: 'ana@email.com', phone: '09191122334', service: 'Corporate Event', date: '2024-06-10', time: '9:00 AM', address: 'Office Building', package: 'Classic - ₱8,500', status: 'Completed', amount: 8500, downPayment: 4250, notes: 'Annual corporate event' },
  { id: 4, client: 'Roberto Santos', email: 'roberto@email.com', phone: '09201234567', service: 'Graduation', date: '2024-06-08', time: '3:00 PM', address: 'University', package: 'Elegance - ₱15,000', status: 'Completed', amount: 15000, downPayment: 7500, notes: '' },
  { id: 5, client: 'Sofía Reyes', email: 'sofia@email.com', phone: '09217654321', service: 'Product Shoot', date: '2024-06-05', time: '11:00 AM', address: 'Studio A', package: 'Classic - ₱8,500', status: 'Completed', amount: 8500, downPayment: 4250, notes: 'Product catalog shoot' },
];

const emptyFormData = {
  clientId: '',
  clientName: '',
  clientEmail: '',
  clientPhone: '',
  service: '',
  date: '',
  time: '',
  address: '',
  package: '',
  status: 'Pending',
  notes: '',
  downPayment: '',
};

const AdminBookings = () => {
  const { addToast } = useToast();
  
  const [bookings, setBookings] = useLocalStorage('snapsmart_bookings', INITIAL_BOOKINGS);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const [formData, setFormData] = useState(emptyFormData);
  const [editingBooking, setEditingBooking] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [bookingToDelete, setBookingToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Get today's date in YYYY-MM-DD format
  const getToday = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today.toISOString().split('T')[0];
  }, []);

  // Check if a date is already booked
  const isDateBooked = useCallback((date, excludeBookingId = null) => {
    return bookings.some(booking => 
      booking.date === date && booking.id !== excludeBookingId
    );
  }, [bookings]);

  // Get package price from package name
  const getPackagePrice = useCallback((packageName) => {
    const match = packageName.match(/₱([\d,]+)/);
    return match ? parseInt(match[1].replace(/,/g, '')) : 0;
  }, []);

  // Filtered bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter(booking => {
      const matchesFilter = filter === 'All' || booking.status === filter;
      const matchesSearch = searchTerm === '' || 
        booking.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.email?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [bookings, filter, searchTerm]);

  // Paginated bookings
  const paginatedBookings = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredBookings.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBookings, currentPage]);

  const totalPages = useMemo(() => Math.ceil(filteredBookings.length / ITEMS_PER_PAGE), [filteredBookings.length]);

  // Statistics
  const stats = useMemo(() => ({
    total: bookings.length,
    totalRevenue: bookings.reduce((sum, b) => sum + b.amount, 0),
    completed: bookings.filter(b => b.status === 'Completed').length,
    pending: bookings.filter(b => b.status === 'Pending').length,
    confirmed: bookings.filter(b => b.status === 'Confirmed').length,
  }), [bookings]);

  // Form handlers
  const handleFormChange = useCallback((e) => {
    const { name, value } = e.target;
    
    if (name === 'date' && isDateBooked(value, editingBooking?.id)) {
      addToast('This date is already booked. Please select another date.', 'warning');
      return;
    }

    if (name === 'package') {
      const price = getPackagePrice(value);
      setFormData(prev => ({
        ...prev,
        [name]: value,
        downPayment: prev.downPayment || Math.floor(price / 2)
      }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  }, [isDateBooked, getPackagePrice, editingBooking, addToast]);

  const handleClientSelect = useCallback((e) => {
    // For now, we'll allow manual entry
    // In production, this would connect to a client database
    setFormData(prev => ({ ...prev, clientName: e.target.value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    
    if (!formData.clientName || !formData.service || !formData.date || !formData.package) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    const packagePrice = getPackagePrice(formData.package);
    const downPayment = formData.downPayment ? parseInt(formData.downPayment) : Math.floor(packagePrice / 2);

    if (editingBooking) {
      // Update existing booking
      setBookings(prev => prev.map(booking => 
        booking.id === editingBooking.id 
          ? { 
              ...booking, 
              ...formData, 
              amount: packagePrice, 
              downPayment,
              package: formData.package 
            }
          : booking
      ));
      addToast('Booking updated successfully!', 'success');
    } else {
      // Create new booking
      const newBooking = {
        id: Math.max(...bookings.map(b => b.id), 0) + 1,
        ...formData,
        amount: packagePrice,
        downPayment,
        package: formData.package,
      };
      setBookings(prev => [...prev, newBooking]);
      addToast('Booking created successfully!', 'success');
    }

    handleCloseModal();
  }, [formData, editingBooking, getPackagePrice, bookings, setBookings, addToast]);

  const handleEdit = useCallback((booking) => {
    setEditingBooking(booking);
    setFormData({
      ...booking,
      package: booking.package,
      downPayment: booking.downPayment.toString(),
    });
    setShowNewBookingModal(true);
  }, []);

  const handleDelete = useCallback((booking) => {
    setBookingToDelete(booking);
    setShowDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (bookingToDelete) {
      setBookings(prev => prev.filter(b => b.id !== bookingToDelete.id));
      addToast(`Booking for "${bookingToDelete.client}" has been deleted`, 'success');
      setBookingToDelete(null);
    }
  }, [bookingToDelete, setBookings, addToast]);

  const handleCloseModal = useCallback(() => {
    setShowNewBookingModal(false);
    setEditingBooking(null);
    setFormData(emptyFormData);
  }, []);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const getStatusColor = useCallback((status) => {
    return STATUS_CONFIG[status]?.color || '#6b7280';
  }, []);

  const getStatusIcon = useCallback((status) => {
    return STATUS_CONFIG[status]?.icon || '•';
  }, []);

  // Calculate remaining balance
  const calculateBalance = useCallback((booking) => {
    return booking.amount - booking.downPayment;
  }, []);

  return (
    <div className="admin-bookings">
      <div className="page-header">
        <div>
          <h1>Manage Bookings</h1>
          <p>View, update, and manage all client bookings</p>
        </div>
        <button 
          className="btn-primary" 
          onClick={() => setShowNewBookingModal(true)}
        >
          + New Booking
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="booking-stats">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Bookings</span>
        </div>
        <div className="stat-card revenue">
          <span className="stat-value">{formatCurrency(stats.totalRevenue)}</span>
          <span className="stat-label">Total Revenue</span>
        </div>
        <div className="stat-card completed">
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card pending">
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card confirmed">
          <span className="stat-value">{stats.confirmed}</span>
          <span className="stat-label">Confirmed</span>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="search-wrapper">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by client, service, or email..."
          />
        </div>

        <div className="filter-buttons">
          {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(status => (
            <button
              key={status}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
              onClick={() => { setFilter(status); setCurrentPage(1); }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bookings-card">
        <div className="table-header">
          <span className="results-count">
            Showing {paginatedBookings.length} of {filteredBookings.length} bookings
          </span>
        </div>
        <table className="bookings-table">
          <thead>
            <tr>
              <th scope="col">Client</th>
              <th scope="col">Service</th>
              <th scope="col">Date & Time</th>
              <th scope="col">Amount</th>
              <th scope="col">Down Payment</th>
              <th scope="col">Balance</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBookings.map(booking => (
              <tr key={booking.id}>
                <td className="client-col">
                  <div className="client-info">
                    <span className="client-initial">{booking.client.charAt(0).toUpperCase()}</span>
                    <div className="client-details">
                      <span className="client-name">{booking.client}</span>
                      {booking.email && <span className="client-email">{booking.email}</span>}
                    </div>
                  </div>
                </td>
                <td>{booking.service}</td>
                <td>
                  <div className="datetime">
                    <span className="date">{booking.date}</span>
                    {booking.time && <span className="time">{booking.time}</span>}
                  </div>
                </td>
                <td className="amount">{formatCurrency(booking.amount)}</td>
                <td className="amount paid">{formatCurrency(booking.downPayment)}</td>
                <td className="amount balance">{formatCurrency(calculateBalance(booking))}</td>
                <td>
                  <span 
                    className="status-badge" 
                    style={{ backgroundColor: getStatusColor(booking.status) }}
                  >
                    {getStatusIcon(booking.status)} {booking.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn-action btn-edit" 
                      onClick={() => handleEdit(booking)}
                      aria-label={`Edit booking for ${booking.client}`}
                      title="Edit Booking"
                    >
                      📝
                    </button>
                    <button 
                      className="btn-action btn-delete" 
                      onClick={() => handleDelete(booking)}
                      aria-label={`Delete booking for ${booking.client}`}
                      title="Delete Booking"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paginatedBookings.length === 0 && (
              <tr>
                <td colSpan="8" className="no-results">
                  No bookings found matching your criteria
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredBookings.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}

      {/* New/Edit Booking Modal */}
      <Modal
        isOpen={showNewBookingModal}
        onClose={handleCloseModal}
        title={editingBooking ? 'Edit Booking' : 'Create New Booking'}
        size="large"
        footer={
          <>
            <button className="btn-cancel" onClick={handleCloseModal}>
              Cancel
            </button>
            <button className="btn-submit" onClick={handleSubmit}>
              {editingBooking ? 'Update Booking' : 'Create Booking'}
            </button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="booking-form">
          {/* Client Information */}
          <div className="form-section">
            <h3>Client Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="clientName">Client Name *</label>
                <input 
                  type="text" 
                  id="clientName"
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleClientSelect}
                  placeholder="Enter client name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="clientEmail">Email</label>
                <input 
                  type="email" 
                  id="clientEmail"
                  name="clientEmail"
                  value={formData.clientEmail || ''}
                  onChange={handleFormChange}
                  placeholder="client@email.com"
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="clientPhone">Phone</label>
              <input 
                type="tel" 
                id="clientPhone"
                name="clientPhone"
                value={formData.clientPhone || ''}
                onChange={handleFormChange}
                placeholder="09XX XXX XXXX"
              />
            </div>
          </div>

          {/* Event Details */}
          <div className="form-section">
            <h3>Event Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="service">Event Type *</label>
                <select 
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select event type</option>
                  {EVENT_TYPES.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">Event Date *</label>
                <input 
                  type="date" 
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  min={getToday()}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="time">Event Time</label>
                <input 
                  type="time" 
                  id="time"
                  name="time"
                  value={formData.time || ''}
                  onChange={handleFormChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="address">Event Address</label>
                <input 
                  type="text" 
                  id="address"
                  name="address"
                  value={formData.address || ''}
                  onChange={handleFormChange}
                  placeholder="Venue location"
                />
              </div>
            </div>
          </div>

          {/* Package & Payment */}
          <div className="form-section">
            <h3>Package & Payment</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="package">Package *</label>
                <select 
                  id="package"
                  name="package"
                  value={formData.package}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select package</option>
                  {PACKAGES.map(pkg => (
                    <option key={pkg.id} value={`${pkg.name} - ₱${pkg.price.toLocaleString()}`}>
                      {pkg.name} - ₱{pkg.price.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select 
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleFormChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="downPayment">Down Payment (₱)</label>
              <input 
                type="number" 
                id="downPayment"
                name="downPayment"
                value={formData.downPayment}
                onChange={handleFormChange}
                placeholder="Leave blank for 50% of total"
                min="0"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="form-section">
            <div className="form-group">
              <label htmlFor="notes">Additional Notes</label>
              <textarea 
                id="notes"
                name="notes"
                value={formData.notes || ''}
                onChange={handleFormChange}
                placeholder="Any special requests or notes..." 
                rows="3"
              />
            </div>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Booking"
        message={`Are you sure you want to delete the booking for "${bookingToDelete?.client}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default AdminBookings;