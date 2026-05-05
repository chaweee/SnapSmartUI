import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaCamera, FaEnvelope, FaPhone, FaUser, FaPalette, FaCheck, FaMapMarkerAlt } from 'react-icons/fa';
import './BookNow.css';

function BookNow({ isLoggedIn, user, setIsLoggedIn, setUser }) {
  const [searchParams] = useSearchParams();
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    eventDate: '',
    eventTime: '',
    eventType: '',
    customEventType: '',
    eventAddress: '',
    weddingChurch: '',
    motif: '',
    customMotif: '',
    package: searchParams.get('package') || '',
    includePhotoshoot: false,
    additionalNotes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const eventTypes = ['Wedding', 'Birthday', 'Corporate Event', 'Graduation', 'Christening', 'Family Portrait', 'Other'];
  
  const motifOptions = {
    'Wedding': [
      'White & Gold',
      'Rose Gold & Blush',
      'Navy Blue & Gold',
      'Silver & White',
      'Emerald Green & Gold',
      'Burgundy & Gold',
      'Champagne & Ivory',
      'Black & White',
      'Pastel Rainbow',
      'Custom Color'
    ],
    'Birthday': [
      'Lightning McQueen',
      'Spider-Man',
      'Mickey Mouse',
      'Minions',
      'Frozen',
      'Avengers',
      'Princess Theme',
      'Dinosaur',
      'Superhero Mix',
      'Custom Character'
    ],
    'Christening': [
      'Lightning McQueen',
      'Spider-Man',
      'Hello Kitty',
      'Winnie The Pooh',
      'Peppa Pig',
      'Dora The Explorer',
      'Elmo',
      'Baby Sharks',
      'Teddy Bears',
      'Custom Theme'
    ],
    'Corporate Event': [
      'Professional Blue',
      'Modern Black & White',
      'Corporate Gray',
      'Vibrant & Creative',
      'Minimalist',
      'Tech & Innovation',
      'Custom Corporate'
    ],
    'Graduation': [
      'Classic Black & Gold',
      'School Colors',
      'Modern Minimalist',
      'Vibrant & Fun',
      'Elegant & Formal',
      'Custom Theme'
    ],
    'Family Portrait': [
      'Natural Outdoor',
      'Studio Neutral',
      'Warm & Cozy',
      'Bright & Vibrant',
      'Monochrome',
      'Custom Style'
    ],
    'Other': [
      'Classic & Elegant',
      'Modern & Minimalist',
      'Romantic & Vintage',
      'Bohemian & Artistic',
      'Tropical & Vibrant',
      'Casual & Candid',
      'Custom Theme'
    ]
  };

  const packageDetails = {
    'Royal - ₱30,000': {
      name: 'Royal',
      price: '₱30,000',
      type: 'Photo & Video',
      inclusions: [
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
    'Elegance - ₱15,000': {
      name: 'Elegance',
      price: '₱15,000',
      type: 'Photo & Video',
      inclusions: [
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
    'Classic - ₱8,500': {
      name: 'Classic',
      price: '₱8,500',
      type: 'Photo Only',
      inclusions: [
        '1 Photographer',
        'Coffee Table Album',
        'Pre-Nuptial Shoot',
        '2pcs 8Rsize Picture w/ Elegant Frame',
        '2x3 Tarpaulin',
        'Softcopy on 32gb FLASHDRIVE'
      ]
    },
    'Memories - ₱3,500': {
      name: 'Memories',
      price: '₱3,500',
      priceWithPhotoshoot: '₱5,000',
      type: 'Soft Copies Only',
      inclusions: [
        'Whole Event Soft Copies',
        'FREE 32gb Flashdrive'
      ],
      inclusionsWithPhotoshoot: [
        'Whole Event Soft Copies',
        'FREE 32gb Flashdrive',
        'Professional Photoshoot Coverage'
      ]
    }
  };

  const packages = ['Royal - ₱30,000', 'Elegance - ₱15,000', 'Classic - ₱8,500', 'Memories - ₱3,500'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'eventType') {
      setFormData({ ...formData, [name]: value, motif: '', customMotif: '', customEventType: '', weddingChurch: '' });
    } else if (name === 'includePhotoshoot') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking Data:', formData);
    
    if (!isLoggedIn) {
      const newUser = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      };
      setUser(newUser);
      setIsLoggedIn(true);
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        eventDate: '',
        eventTime: '',
        eventType: '',
        customEventType: '',
        eventAddress: '',
        weddingChurch: '',
        motif: '',
        customMotif: '',
        package: '',
        includePhotoshoot: false,
        additionalNotes: ''
      });
    }, 3000);
  };

  const currentMotifOptions = motifOptions[formData.eventType] || [];
  const isCustomMotifSelected = formData.motif === 'Custom Color' || formData.motif === 'Custom Theme' || formData.motif === 'Custom Character';
  const selectedPackageDetails = packageDetails[formData.package];
  const isSoftCopiesPackage = formData.package === 'Memories - ₱3,500';
  const finalPrice = isSoftCopiesPackage && formData.includePhotoshoot 
    ? selectedPackageDetails.priceWithPhotoshoot 
    : selectedPackageDetails?.price;
  const finalInclusions = isSoftCopiesPackage && formData.includePhotoshoot
    ? selectedPackageDetails.inclusionsWithPhotoshoot
    : selectedPackageDetails?.inclusions;

  useEffect(() => {
    const packageFromUrl = searchParams.get('package');
    if (packageFromUrl) {
      setFormData(prev => ({ ...prev, package: packageFromUrl }));
    }
  }, [searchParams]);

  if (submitted) {
    return (
      <div className="book-now">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Booking Request Submitted!</h2>
          <p>Thank you for your booking request. We will contact you within 24 hours to confirm your appointment.</p>
          <p>Check your email for updates.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="book-now">
      <div className="book-header">
        <h1>Book Your Photography Session</h1>
        <p>Fill out the form below to schedule your session with Toni Photography</p>
      </div>

      <div className="book-container">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h2>Personal Information</h2>

            <div className="form-group">
              <label htmlFor="name">
                <FaUser /> Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <FaEnvelope /> Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                <FaPhone /> Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+63 9XX XXXX XXX"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Event Details</h2>

            <div className="form-group">
              <label htmlFor="eventType">
                <FaCamera /> Event Type
              </label>
              <select
                id="eventType"
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
              >
                <option value="">Select event type</option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {formData.eventType === 'Other' && (
              <div className="form-group custom-input-group">
                <label htmlFor="customEventType">
                  <FaCamera /> Please specify your event type
                </label>
                <input
                  type="text"
                  id="customEventType"
                  name="customEventType"
                  value={formData.customEventType}
                  onChange={handleChange}
                  required={formData.eventType === 'Other'}
                  placeholder="e.g., Product Launch, Corporate Retreat, Family Reunion"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="eventAddress">
                <FaMapMarkerAlt /> Event Address / Location
              </label>
              <input
                type="text"
                id="eventAddress"
                name="eventAddress"
                value={formData.eventAddress}
                onChange={handleChange}
                required
                placeholder="Enter the venue or event location"
              />
            </div>

            {formData.eventType === 'Wedding' && (
              <div className="form-group">
                <label htmlFor="weddingChurch">
                  <FaMapMarkerAlt /> Wedding Church / Ceremony Venue
                </label>
                <input
                  type="text"
                  id="weddingChurch"
                  name="weddingChurch"
                  value={formData.weddingChurch}
                  onChange={handleChange}
                  placeholder="Enter the church or ceremony venue name and address"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="eventDate">
                <FaCalendarAlt /> Event Date
              </label>
              <input
                type="date"
                id="eventDate"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="eventTime">
                <FaClock /> Event Time
              </label>
              <input
                type="time"
                id="eventTime"
                name="eventTime"
                value={formData.eventTime}
                onChange={handleChange}
                required
              />
            </div>

            {formData.eventType && (
              <>
                <div className="form-group">
                  <label htmlFor="motif">
                    <FaPalette /> {formData.eventType === 'Wedding' ? 'Color Theme' : 'Motif / Theme'}
                  </label>
                  <select
                    id="motif"
                    name="motif"
                    value={formData.motif}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select {formData.eventType === 'Wedding' ? 'color' : 'motif/theme'}</option>
                    {currentMotifOptions.map((theme) => (
                      <option key={theme} value={theme}>
                        {theme}
                      </option>
                    ))}
                  </select>
                </div>

                {isCustomMotifSelected && (
                  <div className="form-group custom-input-group">
                    <label htmlFor="customMotif">
                      <FaPalette /> Please specify your {formData.eventType === 'Wedding' ? 'color preference' : 'custom theme'}
                    </label>
                    <input
                      type="text"
                      id="customMotif"
                      name="customMotif"
                      value={formData.customMotif}
                      onChange={handleChange}
                      required={isCustomMotifSelected}
                      placeholder={formData.eventType === 'Wedding' ? 'e.g., Blush pink with silver accents' : 'e.g., Custom cartoon or character theme'}
                    />
                  </div>
                )}
              </>
            )}
          </div>

          <div className="form-section">
            <h2>Package Selection</h2>

            <div className="form-group">
              <label htmlFor="package">Photography Package</label>
              <select
                id="package"
                name="package"
                value={formData.package}
                onChange={handleChange}
                required
              >
                <option value="">Select a package</option>
                {packages.map((pkg) => {
                  const pkgDetails = packageDetails[pkg];
                  return (
                    <option key={pkg} value={pkg}>
                      {pkg} - {pkgDetails.type}
                    </option>
                  );
                })}
              </select>
            </div>

            {isSoftCopiesPackage && (
              <div className="form-group photoshoot-checkbox">
                <label htmlFor="includePhotoshoot">
                  <input
                    type="checkbox"
                    id="includePhotoshoot"
                    name="includePhotoshoot"
                    checked={formData.includePhotoshoot}
                    onChange={handleChange}
                  />
                  <span>Include Professional Photoshoot? (+₱1,500)</span>
                </label>
              </div>
            )}
          </div>

          <div className="form-section">
            <h2>Additional Notes</h2>
            <div className="form-group">
              <label htmlFor="additionalNotes">Tell us more about your event</label>
              <textarea
                id="additionalNotes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                placeholder="Any special requests or additional information..."
                rows="5"
              ></textarea>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Submit Booking Request
            </button>
          </div>
        </form>

        <div className="booking-sidebar">
          {formData.package ? (
            <div className="package-summary">
              <h3>Selected Package</h3>
              <div className="package-header">
                <div>
                  <h4>{selectedPackageDetails.name}</h4>
                  <p className="package-type">{selectedPackageDetails.type}</p>
                </div>
                <div className="package-price">{finalPrice}</div>
              </div>

              <div className="package-inclusions">
                <h5>What's Included:</h5>
                <ul>
                  {finalInclusions.map((inclusion, index) => (
                    <li key={index}>
                      <FaCheck className="check-icon" />
                      {inclusion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="package-placeholder">
              <p>Select a package to see inclusions and details</p>
            </div>
          )}

          <div className="booking-info">
            <h3>Why Book With Us?</h3>
            <ul>
              <li>✓ Professional & experienced photographers</li>
              <li>✓ Quick turnaround on edited photos</li>
              <li>✓ Secure online gallery for your photos</li>
              <li>✓ Flexible packages to suit your needs</li>
              <li>✓ Friendly and accommodating service</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookNow;
