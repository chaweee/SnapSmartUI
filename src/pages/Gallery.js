import React, { useState } from 'react';
import { FaLock, FaCheckCircle } from 'react-icons/fa';
import './Gallery.css';

function Gallery({ isLoggedIn, user }) {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [openFolder, setOpenFolder] = useState(null); // null = show folders, otherwise show images for that gallery
  const [selectedClient, setSelectedClient] = useState(null); // null = show clients
  const [selectedEvent, setSelectedEvent] = useState(null); // null = show events for client
  const [eventFilter, setEventFilter] = useState('All');

  // Example data: clients with events and images
  const clients = [
    {
      name: 'John Doe',
      events: [
        {
          type: 'Wedding',
          images: [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
            'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99',
            'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
            'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99',
            'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429'
          ]
        },
        {
          type: 'Birthday',
          images: [
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
            'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99',
            'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
            'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99',
            'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9'
          ]
        }
      ]
    },
    {
      name: 'Jane Smith',
      events: [
        {
          type: 'Corporate',
          images: [
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
            'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99',
            'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429',
            'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99',
            'https://images.unsplash.com/photo-1518717758536-85ae29035b6d',
            'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9'
          ]
        }
      ]
    }
  ];

  // Helper to get filtered events for a client
  function getFilteredEvents(client) {
    if (!client) return [];
    if (eventFilter === 'All') return client.events;
    return client.events.filter(e => e.type === eventFilter);
  }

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

  // MAIN FOLDER VIEW: Show all clients
  if (selectedClient === null) {
    return (
      <div className="gallery">
        <div className="gallery-header">
          <h1>Photo Gallery</h1>
          <p>Welcome, {user?.name}! View your beautiful moments</p>
        </div>
        <div className="gallery-folder-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 32,
          marginTop: 32,
          background: '#fafafa',
          padding: '32px 0',
          borderRadius: 24,
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
        }}>
          {clients.map((client, idx) => (
            <div key={client.name} className="gallery-folder" onClick={() => setSelectedClient(idx)} style={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
              transition: 'box-shadow 0.2s, transform 0.2s',
              margin: 0,
              padding: 0,
              overflow: 'hidden',
              border: '1px solid #eee',
              minHeight: 320,
              position: 'relative',
              zIndex: 1
            }}
            onMouseOver={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.13)'; e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)'; }}
            onMouseOut={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.10)'; e.currentTarget.style.transform = 'none'; }}
            >
              <img src={client.events[0]?.images[0]} alt={client.name} style={{
                width: '100%',
                height: 220,
                objectFit: 'cover',
                borderRadius: '16px 16px 0 0',
                boxShadow: 'none',
                margin: 0,
                transition: 'filter 0.2s',
                filter: 'brightness(98%)'
              }} />
              <div style={{ marginTop: 18, fontWeight: 600, fontSize: 20, color: '#222', textAlign: 'center', width: '100%' }}>{client.name}</div>
              <div style={{ color: '#888', fontSize: 14, marginBottom: 16 }}>{client.events.reduce((acc, ev) => acc + ev.images.length, 0)} photos</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // IMAGES VIEW FOR SELECTED CLIENT
  const client = clients[selectedClient];
  // Flatten all images from all events for this client
  const allImages = client.events.flatMap(ev => ev.images);
  return (
    <div className="gallery">
      <div className="gallery-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 0, gap: 0 }}>
        <button className="back-btn" style={{ padding: '8px 18px', borderRadius: 8, background: '#fff', color: '#222', border: '1px solid #ddd', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', marginTop: 8, marginLeft: 8 }} onClick={() => setSelectedClient(null)}>&larr; Back to Gallery</button>
        <div style={{ flex: 1, textAlign: 'center', marginTop: 8 }}>
          <h2 style={{ margin: 0, fontWeight: 700, fontSize: 24, color: '#222' }}>{client.name}'s Gallery</h2>
          <div style={{ color: '#888', fontSize: 15, fontWeight: 500, marginTop: 2 }}>
            {client.events[0]?.type || 'Event'}
          </div>
        </div>
        <div style={{ width: 180 }}></div> {/* Spacer for symmetry */}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '18px 0 0 0' }}>
        <button className="download-all-btn" style={{ padding: '8px 18px', borderRadius: 8, background: '#222', color: '#fff', border: 'none', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Download All</button>
      </div>
      <div className="gallery-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 24,
        marginTop: 24,
        background: '#fff',
        borderRadius: 16,
        boxShadow: 'none',
        padding: '24px 0'
      }}>
        <div className="gallery-masonry" style={{
          columnCount: 3,
          columnGap: '24px',
          width: '100%',
          maxWidth: 1200,
          margin: '32px auto 0',
          padding: 0,
          background: 'none',
        }}>
          {allImages.map((img, idx) => (
            <div
              key={idx}
              className="gallery-masonry-item"
              style={{
                breakInside: 'avoid',
                marginBottom: 24,
                position: 'relative',
                width: '100%',
                borderRadius: 12,
                overflow: 'hidden',
                background: '#fff',
                boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
                cursor: 'pointer',
              }}
              onClick={() => { setModalOpen(true); setModalIndex(idx); }}
            >
              <img src={img} alt={`Gallery ${idx + 1}`} style={{ width: '100%', display: 'block', borderRadius: 12, margin: 0, padding: 0 }} />
              <button
                className="gallery-download-btn"
                style={{ position: 'absolute', left: 12, bottom: 12, zIndex: 4, background: 'rgba(255,255,255,0.92)', border: 'none', borderRadius: '50%', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.10)', cursor: 'pointer', transition: 'background 0.2s' }}
                title="Download"
                onClick={e => { e.stopPropagation(); window.open(img, '_blank'); }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* Full Image Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', maxWidth: 800, width: '90vw', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img
              src={allImages[modalIndex]}
              alt={`${client.name} ${modalIndex + 1}`}
              className="modal-image"
              style={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: 12 }}
            />
            <div className="modal-controls" style={{ marginTop: 18, display: 'flex', gap: 18 }}>
              <button
                onClick={() => setModalIndex((modalIndex - 1 + allImages.length) % allImages.length)}
                disabled={allImages.length <= 1}
                style={{ padding: '6px 18px', borderRadius: 6, background: '#eee', color: '#222', border: 'none', fontWeight: 500, fontSize: 15 }}
              >
                Previous
              </button>
              <button onClick={() => setModalOpen(false)} style={{ padding: '6px 18px', borderRadius: 6, background: '#222', color: '#fff', border: 'none', fontWeight: 500, fontSize: 15 }}>Close</button>
              <button
                onClick={() => setModalIndex((modalIndex + 1) % allImages.length)}
                disabled={allImages.length <= 1}
                style={{ padding: '6px 18px', borderRadius: 6, background: '#eee', color: '#222', border: 'none', fontWeight: 500, fontSize: 15 }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Add this style block for hover effect */}
      <style>{`
        .gallery-masonry-item:hover .gallery-hover-overlay {
          opacity: 1 !important;
          pointer-events: auto !important;
        }
      `}</style>
    </div>
  );
}

export default Gallery;
