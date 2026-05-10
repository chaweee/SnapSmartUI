import React, { useState, useCallback } from 'react';
import { useToast } from '../components/Toast';
import useLocalStorage from '../hooks/useLocalStorage';
import './AdminSettings.css';

const AdminSettings = () => {
  const { addToast } = useToast();
  
  const [settings, setSettings] = useLocalStorage('snapsmart_settings', {
    // Business Information
    businessName: 'SnapSmart Photography',
    businessEmail: 'info@snapsmart.com',
    businessPhone: '09171234567',
    businessAddress: '123 Main Street, Manila, Philippines',
    website: 'https://snapsmart.com',
    
    // Booking Settings
    requireDeposit: true,
    depositPercentage: 50,
    cancellationPolicy: 'Full refund if cancelled 30+ days before event',
    maxBookingsPerDay: 2,
    advanceBookingDays: 180,
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    newBookingAlert: true,
    paymentAlert: true,
    reviewAlert: true,
    
    // Gallery Settings
    defaultGalleryStatus: 'Private',
    galleryExpiryDays: 365,
    allowClientDownload: true,
    watermarkEnabled: true,
    
    // Chatbot Settings
    chatbotEnabled: true,
    autoResponseEnabled: true,
    chatbotGreeting: 'Hello! Welcome to SnapSmart Photography. How can I help you today?',
  });

  const [activeTab, setActiveTab] = useState('business');
  const [formData, setFormData] = useState(settings);

  const handleInputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const handleSave = useCallback(() => {
    setSettings(formData);
    addToast('Settings saved successfully!', 'success');
  }, [formData, setSettings, addToast]);

  const handleReset = useCallback(() => {
    setFormData(settings);
    addToast('Settings reset to defaults', 'info');
  }, [settings, addToast]);

  const tabs = [
    { id: 'business', label: 'Business Info', icon: '🏢' },
    { id: 'booking', label: 'Booking Settings', icon: '📅' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'gallery', label: 'Gallery Settings', icon: '🖼️' },
    { id: 'chatbot', label: 'Chatbot', icon: '🤖' },
  ];

  return (
    <div className="admin-settings">
      <div className="page-header">
        <div>
          <h1>⚙️ Settings</h1>
          <p>Configure your business preferences and system settings</p>
        </div>
      </div>

      <div className="settings-container">
        {/* Settings Navigation */}
        <nav className="settings-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-label">{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Settings Content */}
        <div className="settings-content">
          {/* Business Information */}
          {activeTab === 'business' && (
            <div className="settings-section">
              <h2>Business Information</h2>
              <p className="section-description">Update your business contact details and branding</p>
              
              <div className="form-grid">
                <div className="form-group full-width">
                  <label>Business Name</label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    placeholder="Your business name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="businessEmail"
                    value={formData.businessEmail}
                    onChange={handleInputChange}
                    placeholder="business@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="businessPhone"
                    value={formData.businessPhone}
                    onChange={handleInputChange}
                    placeholder="09XX XXX XXXX"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Business Address</label>
                  <textarea
                    name="businessAddress"
                    value={formData.businessAddress}
                    onChange={handleInputChange}
                    placeholder="Your business address"
                    rows="2"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Website URL</label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Booking Settings */}
          {activeTab === 'booking' && (
            <div className="settings-section">
              <h2>Booking Settings</h2>
              <p className="section-description">Configure booking policies and requirements</p>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Require Deposit</label>
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="requireDeposit"
                      name="requireDeposit"
                      checked={formData.requireDeposit}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="requireDeposit">Require down payment for bookings</label>
                  </div>
                </div>

                <div className="form-group">
                  <label>Deposit Percentage (%)</label>
                  <input
                    type="number"
                    name="depositPercentage"
                    value={formData.depositPercentage}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    disabled={!formData.requireDeposit}
                  />
                </div>

                <div className="form-group">
                  <label>Max Bookings Per Day</label>
                  <input
                    type="number"
                    name="maxBookingsPerDay"
                    value={formData.maxBookingsPerDay}
                    onChange={handleInputChange}
                    min="1"
                    max="10"
                  />
                </div>

                <div className="form-group">
                  <label>Advance Booking (Days)</label>
                  <input
                    type="number"
                    name="advanceBookingDays"
                    value={formData.advanceBookingDays}
                    onChange={handleInputChange}
                    min="30"
                    max="730"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Cancellation Policy</label>
                  <textarea
                    name="cancellationPolicy"
                    value={formData.cancellationPolicy}
                    onChange={handleInputChange}
                    placeholder="Describe your cancellation policy"
                    rows="3"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Settings</h2>
              <p className="section-description">Manage how you receive notifications</p>
              
              <div className="form-grid">
                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="emailNotifications"
                      name="emailNotifications"
                      checked={formData.emailNotifications}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="emailNotifications">
                      <strong>Email Notifications</strong>
                      <span className="toggle-description">Receive notifications via email</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="smsNotifications"
                      name="smsNotifications"
                      checked={formData.smsNotifications}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="smsNotifications">
                      <strong>SMS Notifications</strong>
                      <span className="toggle-description">Receive notifications via SMS</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="newBookingAlert"
                      name="newBookingAlert"
                      checked={formData.newBookingAlert}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="newBookingAlert">
                      <strong>New Booking Alerts</strong>
                      <span className="toggle-description">Get notified when new bookings are made</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="paymentAlert"
                      name="paymentAlert"
                      checked={formData.paymentAlert}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="paymentAlert">
                      <strong>Payment Alerts</strong>
                      <span className="toggle-description">Get notified about payment activities</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="reviewAlert"
                      name="reviewAlert"
                      checked={formData.reviewAlert}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="reviewAlert">
                      <strong>Review Alerts</strong>
                      <span className="toggle-description">Get notified when you receive new reviews</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Gallery Settings */}
          {activeTab === 'gallery' && (
            <div className="settings-section">
              <h2>Gallery Settings</h2>
              <p className="section-description">Configure gallery and photo delivery preferences</p>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Default Gallery Status</label>
                  <select
                    name="defaultGalleryStatus"
                    value={formData.defaultGalleryStatus}
                    onChange={handleInputChange}
                  >
                    <option value="Private">Private</option>
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Gallery Expiry (Days)</label>
                  <input
                    type="number"
                    name="galleryExpiryDays"
                    value={formData.galleryExpiryDays}
                    onChange={handleInputChange}
                    min="30"
                    max="730"
                  />
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="allowClientDownload"
                      name="allowClientDownload"
                      checked={formData.allowClientDownload}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="allowClientDownload">
                      <strong>Allow Client Downloads</strong>
                      <span className="toggle-description">Let clients download their photos directly</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="watermarkEnabled"
                      name="watermarkEnabled"
                      checked={formData.watermarkEnabled}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="watermarkEnabled">
                      <strong>Enable Watermark</strong>
                      <span className="toggle-description">Add watermark to gallery photos</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chatbot Settings */}
          {activeTab === 'chatbot' && (
            <div className="settings-section">
              <h2>Chatbot Settings</h2>
              <p className="section-description">Configure AI chatbot behavior and responses</p>
              
              <div className="form-grid">
                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="chatbotEnabled"
                      name="chatbotEnabled"
                      checked={formData.chatbotEnabled}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="chatbotEnabled">
                      <strong>Enable Chatbot</strong>
                      <span className="toggle-description">Allow chatbot to respond to customer inquiries</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <div className="toggle-group">
                    <input
                      type="checkbox"
                      id="autoResponseEnabled"
                      name="autoResponseEnabled"
                      checked={formData.autoResponseEnabled}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="autoResponseEnabled">
                      <strong>Auto Response</strong>
                      <span className="toggle-description">Automatically respond to common questions</span>
                    </label>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>Chatbot Greeting Message</label>
                  <textarea
                    name="chatbotGreeting"
                    value={formData.chatbotGreeting}
                    onChange={handleInputChange}
                    placeholder="Welcome message for chatbot"
                    rows="3"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="settings-actions">
            <button className="btn-cancel" onClick={handleReset}>
              Reset to Defaults
            </button>
            <button className="btn-primary" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;