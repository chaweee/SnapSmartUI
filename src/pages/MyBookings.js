import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaCheckCircle, FaClock as FaPending, FaTimesCircle, FaDownload } from 'react-icons/fa';
import './MyBookings.css';

function MyBookings({ isLoggedIn, user }) {
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Sample bookings data
  const bookings = [
    {
      id: 1,
      eventType: 'Wedding',
      date: '2024-03-15',
      time: '10:00 AM',
      package: 'Premium',
      status: 'Confirmed',
      location: 'Garden Venue, Makati',
      amount: '₱8,000',
      photos: 287,
      galleryAccess: true
    },
    {
      id: 2,
      eventType: 'Birthday',
      date: '2024-02-28',
      time: '2:00 PM',
      package: 'Professional',
      status: 'Completed',
      location: 'Hotel Ballroom, BGC',
      amount: '₱5,000',
      photos: 156,
      galleryAccess: true
    },
    {
      id: 3,
      eventType: 'Corporate Event',
      date: '2024-04-10',
      time: '9:00 AM',
      package: 'Basic',
      status: 'Pending',
      location: 'Corporate Office, Ortigas',
      amount: '₱3,000',
      photos: 0,
      galleryAccess: false
    }
  ];

  const filteredBookings = selectedStatus === 'all'
    ? bookings
    : bookings.filter(booking => booking.status === selectedStatus);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Confirmed':
        return <FaCheckCircle className="status-icon confirmed" />;
      case 'Completed':
        return <FaCheckCircle className="status-icon completed" />;
      case 'Pending':
        return <FaPending className="status-icon pending" />;
      case 'Cancelled':
        return <FaTimesCircle className="status-icon cancelled" />;
      default:
        return null;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="my-bookings">
        <div className="not-logged-in">
          <p>Please log in to view your bookings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>Welcome back, {user?.name}! Here are your photography sessions</p>
      </div>

      <div className="status-filters">
        <button
          className={`filter-btn ${selectedStatus === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('all')}
        >
          All Bookings ({bookings.length})
        </button>
        <button
          className={`filter-btn ${selectedStatus === 'Pending' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('Pending')}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${selectedStatus === 'Confirmed' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('Confirmed')}
        >
          Confirmed
        </button>
        <button
          className={`filter-btn ${selectedStatus === 'Completed' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('Completed')}
        >
          Completed
        </button>
      </div>

      <div className="bookings-list">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <div className="booking-header-info">
                <div className="booking-title-section">
                  <h3>{booking.eventType}</h3>
                  <span className="package-badge">{booking.package}</span>
                </div>
                <div className="booking-status">
                  {getStatusIcon(booking.status)}
                  <span className={`status-text ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
              </div>

              <div className="booking-details">
                <div className="detail-item">
                  <FaCalendarAlt className="detail-icon" />
                  <div>
                    <p className="detail-label">Date</p>
                    <p className="detail-value">{new Date(booking.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </div>

                <div className="detail-item">
                  <FaClock className="detail-icon" />
                  <div>
                    <p className="detail-label">Time</p>
                    <p className="detail-value">{booking.time}</p>
                  </div>
                </div>

                <div className="detail-item">
                  <FaMapMarkerAlt className="detail-icon" />
                  <div>
                    <p className="detail-label">Location</p>
                    <p className="detail-value">{booking.location}</p>
                  </div>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Amount</span>
                  <p className="detail-value amount">{booking.amount}</p>
                </div>
              </div>

              {booking.status === 'Completed' && (
                <div className="booking-photos">
                  <p><strong>{booking.photos}</strong> photos captured</p>
                  {booking.galleryAccess && (
                    <button className="gallery-btn">
                      <FaDownload /> View Gallery
                    </button>
                  )}
                </div>
              )}

              <div className="booking-actions">
                {booking.status === 'Pending' && (
                  <>
                    <button className="action-btn confirm-btn">Confirm</button>
                    <button className="action-btn cancel-btn">Cancel</button>
                  </>
                )}
                {booking.status === 'Confirmed' && (
                  <>
                    <button className="action-btn reschedule-btn">Reschedule</button>
                    <button className="action-btn contact-btn">Contact</button>
                  </>
                )}
                {booking.status === 'Completed' && (
                  <button className="action-btn review-btn">Leave Review</button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-bookings">
            <p>No bookings found for this status.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
