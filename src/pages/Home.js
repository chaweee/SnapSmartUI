import React from 'react';
import { Link } from 'react-router-dom';
import { FaCamera, FaBook, FaChartLine, FaComments } from 'react-icons/fa';
import './Home.css';
import companyLogo from '../assets/logo.png';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to SNAPSMART</h1>
          <p>Professional Photography Booking & Business Management System</p>
          <p className="subtitle">Capture Your Moments with Toni Photography</p>
          <Link to="/book-now" className="cta-button">
            Book Your Session
          </Link>
          
        </div>
        {/* Step 3: Replace the icon with your logo image */}
        <div className="hero-image">
          {/* We'll use the existing hero-icon class initially for basic sizing, but will refine it in CSS */}
          <img src={companyLogo} alt="SNAPSMART Logo" className="hero-logo" />
        </div>
      

      </section>

      <section className="features">
        <h2>Why Choose SNAPSMART?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <FaBook className="feature-icon" />
            <h3>Easy Booking</h3>
            <p>Book your photography session online with just a few clicks</p>
          </div>
          <div className="feature-card">
            <FaCamera className="feature-icon" />
            <h3>Secure Gallery</h3>
            <p>Access your photos in a secure, organized digital gallery</p>
          </div>
          <div className="feature-card">
            <FaChartLine className="feature-icon" />
            <h3>Track Bookings</h3>
            <p>Monitor all your bookings and payment information in one place</p>
          </div>
          <div className="feature-card">
            <FaComments className="feature-icon" />
            <h3>AI Chatbot</h3>
            <p>Get instant assistance from our intelligent chatbot 24/7</p>
          </div>
        </div>
      </section>

      <section className="about">
        <h2>About SNAPSMART</h2>
        <p>
          SNAPSMART is an AI-powered booking and business analytics system designed for Toni Photography. 
          We streamline the photography booking process, provide secure photo gallery access, and offer 
          comprehensive business management tools. Our platform combines technology with professional service 
          to deliver an exceptional experience for both photographers and clients.
        </p>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <Link to="/book-now" className="primary-button">
          Book Now
        </Link>
      </section>
    </div>
  );
}

export default Home;
