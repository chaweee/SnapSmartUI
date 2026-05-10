import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './AdminLayout.css';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation items with icons and paths
  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/bookings', label: 'Manage Bookings', icon: '📅' },
    { path: '/admin/schedules', label: 'Manage Schedules', icon: '⏰' },
    { path: '/admin/services', label: 'Packages', icon: '💼' },
    { path: '/admin/clients', label: 'Users & Clients', icon: '👥' },
    { path: '/admin/gallery', label: 'Manage Gallery', icon: '🖼️' },
    { path: '/admin/financial', label: 'Financial Records', icon: '💰' },
    { path: '/admin/chatbot', label: 'Chatbot Management', icon: '🤖' },
    { path: '/admin/todo', label: 'To-Do Lists', icon: '✅' },
    { path: '/admin/notifications', label: 'Notifications', icon: '🔔' },
  ];

  const isActive = (path) => location.pathname === path;

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('snapsmart_user');
    navigate('/auth');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  // Get current date and time for greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="admin-container">
      {/* Overlay for mobile */}
      {sidebarOpen && isMobile && (
        <div 
          className="sidebar-overlay" 
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'} ${isMobile ? 'mobile' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src="/assets/logo.png" alt="SnapSmart Logo" className="logo-image" />
            <h2>SnapSmart</h2>
          </div>
          <button 
            className="toggle-btn"
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? '✕' : '☰'}
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul role="menubar">
            {navItems.map((item) => (
              <li key={item.path} role="none">
                <Link 
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={closeSidebar}
                  role="menuitem"
                  aria-current={isActive(item.path) ? 'page' : undefined}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-info">
            <div className="user-avatar">
              <span>👤</span>
            </div>
            <div className="user-details">
              <span className="user-name">Administrator</span>
              <span className="user-role">Admin</span>
            </div>
          </div>
          <button 
            className="logout-btn" 
            onClick={handleLogout}
            aria-label="Logout"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Top Header */}
        <header className="admin-header">
          <div className="header-left">
            {!sidebarOpen && (
              <button 
                className="menu-toggle"
                onClick={toggleSidebar}
                aria-label="Toggle menu"
              >
                ☰
              </button>
            )}
            <div className="header-greeting">
              <h1>{getGreeting()}, Admin</h1>
              <p className="header-date">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
          <div className="header-right">
            <button 
              className="header-notification-btn"
              aria-label="Notifications"
            >
              <span>🔔</span>
              <span className="notification-badge">3</span>
            </button>
            <div className="admin-info">
              <div className="admin-avatar">
                <span>👤</span>
              </div>
              <div className="admin-details">
                <span className="admin-name">Administrator</span>
                <span className="admin-role">Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <section className="admin-content">
          {children}
        </section>
      </main>
    </div>
  );
};

export default AdminLayout;