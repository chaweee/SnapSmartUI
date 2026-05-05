import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Gallery from './pages/Gallery';
import BookNow from './pages/BookNow';
import MyBookings from './pages/MyBookings';
import Chat from './pages/Chat';
import Auth from './pages/Auth';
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

  return (
    <Router>
      <div className="app">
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
      </div>
    </Router>
  );
}

export default App;
