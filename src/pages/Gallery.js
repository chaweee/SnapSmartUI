import React, { useState } from 'react';
import { FaLock, FaCheckCircle } from 'react-icons/fa';
import './Gallery.css';

function Gallery({ isLoggedIn, user }) {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Sample gallery images
  const galleries = [
    {
      id: 1,
      title: 'Wedding Gallery',
      category: 'Weddings',
      images: Array.from({ length: 12 }, (_, i) => `https://via.placeholder.com/300?text=Wedding+${i + 1}`)
    },
    {
      id: 2,
      title: 'Birthday Collections',
      category: 'Birthday',
      images: Array.from({ length: 12 }, (_, i) => `https://via.placeholder.com/300?text=Birthday+${i + 1}`)
    },
    {
      id: 3,
      title: 'Corporate Events',
      category: 'Corporate',
      images: Array.from({ length: 12 }, (_, i) => `https://via.placeholder.com/300?text=Corporate+${i + 1}`)
    }
  ];

  if (!isLoggedIn) {
    return (
      <div className="gallery">
        <div className="gallery-header">
          <h1>Photo Gallery</h1>
        </div>
        <div className="login-prompt">
          <FaLock className="lock-icon" />
          <h2>Gallery Access Restricted</h2>
          <p>You need to log in to view our photo galleries.</p>
          <p>Please sign in with your account to access your photos.</p>
          <a href="/book-now" className="login-link">Login Now</a>
        </div>
      </div>
    );
  }

  if (!acceptedTerms) {
    return (
      <div className="gallery">
        <div className="gallery-header">
          <h1>Photo Gallery</h1>
        </div>
        <div className="terms-modal">
          <div className="terms-content">
            <h2>Terms & Conditions</h2>
            <div className="terms-text">
              <p><strong>Please read and accept our terms before accessing the photo gallery:</strong></p>
              <ul>
                <li>All photos are intellectual property of Toni Photography</li>
                <li>You have the right to view and download your personal photos</li>
                <li>Commercial use of photos is prohibited without explicit permission</li>
                <li>Do not share or redistribute photos without consent</li>
                <li>We maintain the right to use selected photos for promotional purposes</li>
                <li>Data privacy and image protection are our priority</li>
              </ul>
            </div>
            <div className="checkbox-group">
              <input
                type="checkbox"
                id="accept-terms"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <label htmlFor="accept-terms">
                I agree to the terms and conditions
              </label>
            </div>
            <button
              className="accept-btn"
              onClick={() => setAcceptedTerms(true)}
              disabled={!acceptedTerms}
            >
              <FaCheckCircle /> Accept & Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery">
      <div className="gallery-header">
        <h1>Photo Gallery</h1>
        <p>Welcome, {user?.name}! View your beautiful moments</p>
      </div>

      <div className="gallery-categories">
        {galleries.map((gallery, index) => (
          <button
            key={gallery.id}
            className={`category-btn ${galleryIndex === index ? 'active' : ''}`}
            onClick={() => setGalleryIndex(index)}
          >
            {gallery.category}
          </button>
        ))}
      </div>

      <div className="gallery-section">
        <h2>{galleries[galleryIndex].title}</h2>
        <div className="gallery-grid">
          {galleries[galleryIndex].images.map((image, index) => (
            <div key={index} className="gallery-item">
              <img src={image} alt={`Gallery ${index + 1}`} />
              <div className="gallery-overlay">
                <button className="view-btn">View Full</button>
                <button className="download-btn">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
