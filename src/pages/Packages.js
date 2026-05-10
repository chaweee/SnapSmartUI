import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';
import './Packages.css';

function Packages() {
  const packages = [
    {
      id: 1,
      name: 'Royal',
      price: '₱30,000',
      type: 'Photo & Video',
      description: 'Premium full coverage with professional team',
      bookingKey: 'Royal - ₱30,000',
      features: [
        '2 Photographers & 1 Videographer',
        'Magazine Type 40 Pages (8x10 Pictures)',
        'Pre-Nuptial Shoot',
        '10 Page Pre-Nuptial Guestbook',
        '11x14 Signature Frame',
        '2pcs 11x14 Elegant Frame w/ Pictures',
        '2x5 Tarpaulin',
        '3 Minutes Save The Date Video',
        'Wedding Day Highlights Video',
        'Full Coverage Video',
        'Softcopy on 32gb FLASHDRIVE'
      ]
    },
    {
      id: 2,
      name: 'Deluxe',
      price: '₱15,000',
      type: 'Photo & Video',
      description: 'Complete coverage with photographer and videographer',
      highlighted: true,
      bookingKey: 'Elegance - ₱15,000',
      features: [
        '1 Photographer & 1 Videographer',
        'Coffee Table Album',
        'Pre-Nuptial Shoot',
        '1pc 11x14 Picture w/ Elegant Frame',
        '1pc 8Rsize Picture w/ Elegant Frame',
        '2x3 Tarpaulin',
        'Full Coverage Video',
        'Softcopy on 32gb FLASHDRIVE'
      ]
    },
    {
      id: 3,
      name: 'Elegance',
      price: '₱8,500',
      type: 'Photo Only',
      description: 'Professional photography coverage',
      bookingKey: 'Classic - ₱8,500',
      features: [
        '1 Photographer',
        'Coffee Table Album',
        'Pre-Nuptial Shoot',
        '2pcs 8Rsize Picture w/ Elegant Frame',
        '2x3 Tarpaulin',
        'Softcopy on 32gb FLASHDRIVE',
        'High-Resolution Processing',
        'Professional Shoot Coverage'
      ]
    },
    {
      id: 4,
      name: 'Classic',
      price: '₱3,500',
      priceWithPhotoshoot: '₱5,000',
      type: 'Soft Copies Only',
      description: 'Whole Event Soft Copies (with option for photoshoot)',
      bookingKey: 'Memories - ₱3,500',
      features: [
        'Whole Event Soft Copies',
        'FREE 32gb Flashdrive',
        'High-Resolution Processing',
        'Professional Shoot Coverage'
      ],
      featuresWithPhotoshoot: [
        'Whole Event Soft Copies',
        'FREE 32gb Flashdrive',
        'Professional Photoshoot Coverage',
      ],
      hasPhotoshootOption: true
    },

    {
      id: 5,
      name: 'Memories',
      price: '₱3,000',
      type: 'Photoshoot Only',
      description: 'Pure photoshoot session for any occasion',
      bookingKey: 'Photoshoot Only - ₱3,000',
      features: [
        '3 Hours Unlimited Shots',
        'Professional Photographer',
        'Free Soft Copies',
        'FREE 8gb Flashdrive',
        'High-Resolution Processing'
      ]
    },

    {
      id: 6,
      name: 'Film',
      price: '₱5,000',
      type: 'Videdo Only',
      description: 'Pure videography session for any occasion',
      bookingKey: 'Video Only - ₱5,000',
      features: [
        'Whole Event Videography Coverage',
        'Professional Videographer',
        'Free Soft Copies',
        'FREE 8gb Flashdrive',
        'High-Resolution Processing'
      ]
    }
  ];

  return (
    <div className="packages">
      <div className="packages-header">
        <h1>Our Packages</h1>
        <p>Professional photography services tailored to your needs</p>
      </div>

      <div className="packages-grid">
        {packages.map((pkg) => (
          <div key={pkg.id} className={`package-card ${pkg.highlighted ? 'highlighted' : ''}`}>
            {pkg.highlighted && <div className="badge">Most Popular</div>}
            <h2>{pkg.name}</h2>
            <div className="price">
              {pkg.hasPhotoshootOption ? (
                <>
                  <span className="base-price">{pkg.price}</span>
                  <span className="optional-price">or {pkg.priceWithPhotoshoot} with photoshoot</span>
                </>
              ) : (
                pkg.price
              )}
            </div>
            <div className="type">{pkg.type}</div>
            <p className="description">{pkg.description}</p>

            <ul className="features-list">
              {(pkg.featuresWithPhotoshoot ? pkg.features : pkg.features).map((feature, index) => (
                <li key={index}>
                  <FaCheck className="check-icon" />
                  {feature}
                </li>
              ))}
            </ul>

            <Link 
              to={`/book-now?package=${encodeURIComponent(pkg.bookingKey)}`}
              className="book-package-btn"
            >
              Book This Package
            </Link>
          </div>
        ))}
      </div>

      <section className="why-choose">
        <h2>Why Choose Toni Photography?</h2>
        <div className="why-grid">
          <div className="why-item">
            <h3>Professional Quality</h3>
            <p>Experienced photographers and videographers capturing your precious moments</p>
          </div>
          <div className="why-item">
            <h3>Quick Turnaround</h3>
            <p>Edited photos and videos delivered promptly for your enjoyment</p>
          </div>
          <div className="why-item">
            <h3>Secure Storage</h3>
            <p>All files securely stored on high-capacity flashdrives and accessible online</p>
          </div>
          <div className="why-item">
            <h3>Customizable</h3>
            <p>Flexible packages that can be tailored to fit your specific needs and budget</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Packages;
