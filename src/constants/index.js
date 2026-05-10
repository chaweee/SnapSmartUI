// Status configurations
export const STATUS_CONFIG = {
  PENDING: { label: 'Pending', color: '#f59e0b', icon: '⏳' },
  CONFIRMED: { label: 'Confirmed', color: '#3b82f6', icon: '✓' },
  COMPLETED: { label: 'Completed', color: '#10b981', icon: '✓' },
  CANCELLED: { label: 'Cancelled', color: '#ef4444', icon: '✕' },
  ACTIVE: { label: 'Active', color: '#10b981', icon: '●' },
  INACTIVE: { label: 'Inactive', color: '#6b7280', icon: '○' },
  DRAFT: { label: 'Draft', color: '#6b7280', icon: '📝' },
  PUBLISHED: { label: 'Published', color: '#10b981', icon: '🌐' },
  PROCESSING: { label: 'Processing', color: '#3b82f6', icon: '⚙️' },
};

// Event types
export const EVENT_TYPES = [
  'Wedding',
  'Birthday',
  'Corporate Event',
  'Graduation',
  'Christening',
  'Family Portrait',
  'Product Shoot',
  'Engagement',
  'Debut',
  'Anniversary',
  'Other'
];

// Package configurations
export const PACKAGES = [
  { id: 'royal', name: 'Royal', price: 30000, description: 'Premium full-service package' },
  { id: 'elegance', name: 'Elegance', price: 15000, description: 'Mid-tier comprehensive package' },
  { id: 'classic', name: 'Classic', price: 8500, description: 'Standard package' },
  { id: 'memories', name: 'Memories', price: 3500, description: 'Basic package' },
];

// Payment methods
export const PAYMENT_METHODS = [
  { id: 'cash', label: 'Cash', icon: '💵' },
  { id: 'card', label: 'Card', icon: '💳' },
  { id: 'gcash', label: 'GCash', icon: '📱' },
  { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
];

// User roles
export const USER_ROLES = [
  { id: 'administrator', label: 'Administrator' },
  { id: 'photographer', label: 'Photographer' },
  { id: 'staff', label: 'Staff' },
  { id: 'customer', label: 'Customer' },
];

// Notification types
export const NOTIFICATION_TYPES = {
  BOOKING: { id: 'booking', label: 'Booking', icon: '📅', color: '#667eea' },
  PAYMENT: { id: 'payment', label: 'Payment', icon: '💰', color: '#10b981' },
  GALLERY: { id: 'gallery', label: 'Gallery', icon: '🖼️', color: '#06b6d4' },
  REVIEW: { id: 'review', label: 'Review', icon: '⭐', color: '#f59e0b' },
  SCHEDULE: { id: 'schedule', label: 'Schedule', icon: '⏰', color: '#ec4899' },
  SYSTEM: { id: 'system', label: 'System', icon: '📢', color: '#6b7280' },
};

// Activity actions
export const ACTIVITY_ACTIONS = {
  LOGIN: 'Login',
  LOGOUT: 'Logout',
  CREATE: 'Create',
  UPDATE: 'Update',
  DELETE: 'Delete',
  UPLOAD: 'Upload',
  DOWNLOAD: 'Download',
  EXPORT: 'Export',
  REGISTER: 'Register',
};

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'MMMM dd, yyyy',
  INPUT: 'yyyy-MM-dd',
  DATETIME: 'yyyy-MM-dd HH:mm',
  SHORT: 'MMM dd, yyyy',
};

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 25, 50, 100],
};

// Helper functions
export const formatCurrency = (amount, currency = '₱') => {
  return `${currency}${Number(amount).toLocaleString()}`;
};

export const formatDate = (dateString, format = 'short') => {
  const date = new Date(dateString);
  const options = {
    short: { year: 'numeric', month: 'short', day: 'numeric' },
    long: { year: 'numeric', month: 'long', day: 'numeric' },
    full: { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' },
  };
  return date.toLocaleDateString('en-US', options[format] || options.short);
};

export const getStatusConfig = (status) => {
  const upperStatus = status.toUpperCase().replace(' ', '_');
  return STATUS_CONFIG[upperStatus] || { label: status, color: '#6b7280', icon: '•' };
};