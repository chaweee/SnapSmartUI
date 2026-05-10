import React, { useState, useMemo, useEffect } from 'react';
import { useToast } from '../components/Toast';
import SearchInput from '../components/SearchInput';
import Pagination from '../components/Pagination';
import { formatCurrency } from '../constants';
import './AdminClients.css';

const ITEMS_PER_PAGE = 10;

/* =========================================
   TEMPORARY UI CLIENTS
========================================= */
const TEMP_CLIENTS = [
  {
    id: 1,
    name: 'Juan Dela Cruz',
    email: 'juan@gmail.com',
    phone: '09123456789',
    password: 'hashed_password_here', // Hidden in UI
    totalBookings: 5,
    totalSpent: 12500,
    lastBooking: 'May 02, 2026',
    joinDate: 'Jan 2026',
  },
  {
    id: 2,
    name: 'Maria Santos',
    email: 'maria@gmail.com',
    phone: '09987654321',
    password: 'hashed_password_here',
    totalBookings: 11,
    totalSpent: 45600,
    lastBooking: 'May 08, 2026',
    joinDate: 'Dec 2025',
  },
  {
    id: 3,
    name: 'Carlo Reyes',
    email: 'carlo@gmail.com',
    phone: '09112233445',
    password: 'hashed_password_here',
    totalBookings: 2,
    totalSpent: 3200,
    lastBooking: 'Apr 14, 2026',
    joinDate: 'Feb 2026',
  },
  {
    id: 4,
    name: 'Angela Torres',
    email: 'angela@gmail.com',
    phone: '09456789123',
    password: 'hashed_password_here',
    totalBookings: 7,
    totalSpent: 18500,
    lastBooking: 'May 09, 2026',
    joinDate: 'Nov 2025',
  },
  {
    id: 5,
    name: 'Mark Bautista',
    email: 'mark@gmail.com',
    phone: '09170000000',
    password: 'hashed_password_here',
    totalBookings: 15,
    totalSpent: 60500,
    lastBooking: 'May 10, 2026',
    joinDate: 'Oct 2025',
  },
];

const AdminClients = () => {
  const { addToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  /* =========================================
     CLIENT STATE
  ========================================= */
  const [clients, setClients] = useState(TEMP_CLIENTS);

  /* =========================================
     MODAL & FORM STATE
  ========================================= */
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  /* =========================================
     ADD CLIENT HANDLERS
  ========================================= */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClient((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddClient = (e) => {
    e.preventDefault();

    // Basic Validation
    if (!newClient.name || !newClient.email || !newClient.password) {
      addToast('Name, Email, and Password are required!', 'error');
      return;
    }

    // Create the new client object with default empty stats
    const clientToAdd = {
      id: Date.now(), 
      name: newClient.name,
      email: newClient.email,
      phone: newClient.phone,
      password: newClient.password, // In a real app, this goes to the backend to be hashed
      totalBookings: 0,
      totalSpent: 0,
      lastBooking: '-',
      joinDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    };

    // Update state to include new client at the top of the list
    setClients([clientToAdd, ...clients]);

    // Reset form and close modal
    setNewClient({ name: '', email: '', phone: '', password: '' });
    setIsModalOpen(false);
    addToast(`${clientToAdd.name} was added successfully!`, 'success');
  };

  /* =========================================
     SEARCH (Status filter removed)
  ========================================= */
  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      return (
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.phone.includes(searchTerm)
      );
    });
  }, [clients, searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  /* =========================================
     PAGINATION
  ========================================= */
  const totalPages = Math.ceil(filteredClients.length / ITEMS_PER_PAGE);

  const paginatedClients = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredClients.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredClients, currentPage]);

  /* =========================================
     STATS
  ========================================= */
  const stats = useMemo(() => {
    const totalRevenue = clients.reduce((sum, c) => sum + c.totalSpent, 0);

    return {
      total: clients.length,
      totalRevenue,
      avg: clients.length > 0 ? totalRevenue / clients.length : 0,
    };
  }, [clients]);

  const handleView = (client) => {
    addToast(`Viewing ${client.name}`, 'info');
  };

  return (
    <div className="admin-clients">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Users & Clients</h1>
          <p>Manage all registered clients and their information</p>
        </div>

        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          + Add Client
        </button>
      </div>

      {/* STATS (Status cards removed) */}
      <div className="clients-summary">
        <div className="summary-card">
          <span className="summary-label">Total Clients</span>
          <span className="summary-value">{stats.total}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Revenue</span>
          <span className="summary-value">{formatCurrency(stats.totalRevenue)}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Avg Client Value</span>
          <span className="summary-value">{formatCurrency(stats.avg)}</span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="search-section">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by name, email, or phone..."
        />
      </div>

      {/* TABLE */}
      <div className="users-card">
        <p style={{ marginBottom: '15px', fontWeight: '600', color: '#64748b' }}>
          Showing {paginatedClients.length} of {filteredClients.length} clients
        </p>

        <table className="users-table">
          <thead>
            <tr>
              <th>Client</th>
              <th>Contact</th>
              <th>Bookings</th>
              <th>Total Spent</th>
              <th>Last Booking</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedClients.map((client) => (
              <tr key={client.id}>
                <td>
                  <div className="user-info">
                    <div className="user-initial">
                      {client.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong>{client.name}</strong>
                      <br />
                      <small>Since {client.joinDate}</small>
                    </div>
                  </div>
                </td>
                <td>
                  {client.email}
                  <br />
                  {client.phone}
                </td>
                <td>{client.totalBookings}</td>
                <td>{formatCurrency(client.totalSpent)}</td>
                <td>{client.lastBooking}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-edit" onClick={() => handleView(client)}>
                      👁️
                    </button>
                    <button className="btn-edit">✏️</button>
                    <button className="btn-delete">🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
            {paginatedClients.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                  No clients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          totalItems={filteredClients.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}

      {/* =========================================
          ADD CLIENT MODAL
      ========================================= */}
      {isModalOpen && (
        <div
          className="modal-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            className="modal-content"
            style={{
              background: '#fff',
              padding: '25px',
              borderRadius: '8px',
              width: '400px',
              maxWidth: '90%',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '1.25rem' }}>
              Add New Client
            </h2>

            <form onSubmit={handleAddClient}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newClient.name}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={newClient.email}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={newClient.phone}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
              </div>

              <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Initial Password *</label>
                <input
                  type="password"
                  name="password"
                  value={newClient.password}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '4px',
                    border: '1px solid #ccc',
                    background: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '8px 16px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Save Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminClients;