import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaCamera, FaUser, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

function Navbar({ isLoggedIn, user, setIsLoggedIn }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <FaCamera className="logo-icon" /> SNAPSMART
        </Link>

        <div className="menu-icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/packages" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Packages
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/gallery" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Gallery
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/book-now" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Book Now
            </Link>
          </li>
          {isLoggedIn && (
            <li className="nav-item">
              <Link to="/my-bookings" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                My Bookings
              </Link>
            </li>
          )}
          {isLoggedIn && (user?.role === 'admin' || user?.role === 'administrator') && (
            <li className="nav-item">
              <Link to="/admin/dashboard" className="nav-link admin-link" onClick={() => setMobileMenuOpen(false)}>
                ⚙️ Admin Panel
              </Link>
            </li>
          )}
          <li className="nav-item">
            <Link to="/chat" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Chat
            </Link>
          </li>
          <li className="nav-item auth-section">
            {isLoggedIn ? (
              <>
                <span className="user-info">
                  <FaUser /> {user?.name || 'User'}
                </span>
                <button className="logout-btn" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <Link to="/auth" className="login-btn" onClick={() => setMobileMenuOpen(false)}>
                Login / Signup
              </Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
