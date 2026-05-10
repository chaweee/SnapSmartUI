import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import Navbar from './components/Navbar';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Gallery from './pages/Gallery';
import BookNow from './pages/BookNow';
import MyBookings from './pages/MyBookings';
import Chat from './pages/Chat';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookings from './pages/AdminBookings';
import AdminClients from './pages/AdminClients';
import AdminSchedules from './pages/AdminSchedules';
import AdminGallery from './pages/AdminGallery';
import AdminFinancial from './pages/AdminFinancial';
import AdminChatbot from './pages/AdminChatbot';
import AdminServices from './pages/AdminServices';
import AdminNotifications from './pages/AdminNotifications';
import AdminTodo from './pages/AdminTodo';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('snapsmart_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Error loading user from localStorage:', error);
      }
    }
  }, []);

  // Save user to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('snapsmart_user', JSON.stringify(user));
    }
  }, [user]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('snapsmart_user');
  };

  // Admin route protection
  const isAdmin = user?.role === 'admin' || user?.role === 'administrator';

  return (
    <ToastProvider>
      <Router>
        <div className="app">
        <Routes>
          {/* Admin Routes - wrapped with AdminLayout */}
          <Route
            path="/admin/*"
            element={
              isAdmin ? (
                <AdminLayout>
                  <Routes>
                    <Route path="/dashboard" element={<AdminDashboard />} />
                    <Route path="/bookings" element={<AdminBookings />} />
                    <Route path="/schedules" element={<AdminSchedules />} />
                    <Route path="/clients" element={<AdminClients />} />
                    <Route path="/gallery" element={<AdminGallery />} />
                    <Route path="/financial" element={<AdminFinancial />} />
                    <Route path="/chatbot" element={<AdminChatbot />} />
                    <Route path="/services" element={<AdminServices />} />
                    <Route path="/notifications" element={<AdminNotifications />} />
                    <Route path="/todo" element={<AdminTodo />} />
                    <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
                  </Routes>
                </AdminLayout>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          {/* Client Routes */}
          <Route
            path="*"
            element={
              <>
                <Navbar isLoggedIn={isLoggedIn} user={user} setIsLoggedIn={handleLogout} />
                <main className="app-main">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/packages" element={<Packages />} />
                    <Route path="/gallery" element={<Gallery isLoggedIn={isLoggedIn} user={user} />} />
                    <Route path="/book-now" element={<BookNow isLoggedIn={isLoggedIn} user={user} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
                    <Route path="/my-bookings" element={<MyBookings isLoggedIn={isLoggedIn} user={user} />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/auth" element={<Auth setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
                  </Routes>
                </main>
              </>
            }
          />
        </Routes>
      </div>
    </Router>
    </ToastProvider>
  );
}

export default App;
