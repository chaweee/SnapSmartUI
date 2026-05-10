import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import SearchInput from '../components/SearchInput';
import Pagination from '../components/Pagination';
import useLocalStorage from '../hooks/useLocalStorage';
import { formatCurrency } from '../constants';
import './AdminGallery.css';

const ITEMS_PER_PAGE = 9;

const STATUS_CONFIG = {
  Published: { color: '#10b981', bg: '#d1fae5' },
  Processing: { color: '#3b82f6', bg: '#dbeafe' },
  Draft: { color: '#6b7280', bg: '#f3f4f6' },
  Private: { color: '#f59e0b', bg: '#fef3c7' },
};

const INITIAL_GALLERIES = [
  { id: 1, event: 'Juan Wedding Photography', client: 'Juan dela Cruz', photos: 245, uploadDate: '2024-06-15', status: 'Published', category: 'Wedding', coverPhoto: null },
  { id: 2, event: 'Maria Birthday Party', client: 'Maria Santos', photos: 89, uploadDate: '2024-06-12', status: 'Processing', category: 'Birthday', coverPhoto: null },
  { id: 3, event: 'Ana Corporate Event', client: 'Ana Garcia', photos: 156, uploadDate: '2024-06-10', status: 'Published', category: 'Corporate', coverPhoto: null },
  { id: 4, event: 'Roberto Graduation', client: 'Roberto Santos', photos: 203, uploadDate: '2024-06-08', status: 'Published', category: 'Graduation', coverPhoto: null },
  { id: 5, event: 'Sofia Product Shoot', client: 'Sofía Reyes', photos: 124, uploadDate: '2024-06-05', status: 'Draft', category: 'Product', coverPhoto: null },
  { id: 6, event: 'Elena Family Portrait', client: 'Elena Lopez', photos: 45, uploadDate: '2024-06-03', status: 'Published', category: 'Portrait', coverPhoto: null },
  { id: 7, event: 'Carlos Engagement', client: 'Carlos Reyes', photos: 178, uploadDate: '2024-06-01', status: 'Published', category: 'Engagement', coverPhoto: null },
  { id: 8, event: 'Anna Debut', client: 'Anna Martinez', photos: 312, uploadDate: '2024-05-28', status: 'Published', category: 'Debut', coverPhoto: null },
  { id: 9, event: 'Tech Conference', client: 'Tech Corp', photos: 267, uploadDate: '2024-05-25', status: 'Private', category: 'Corporate', coverPhoto: null },
];

const CATEGORIES = ['All', 'Wedding', 'Birthday', 'Corporate', 'Graduation', 'Portrait', 'Product', 'Engagement', 'Debut', 'Other'];

const AdminGallery = () => {
  const { addToast } = useToast();
  
  const [galleries, setGalleries] = useLocalStorage('snapsmart_galleries', INITIAL_GALLERIES);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [galleryToDelete, setGalleryToDelete] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Filtered galleries
  const filteredGalleries = useMemo(() => {
    return galleries.filter(gallery => {
      const matchesSearch = searchTerm === '' || 
        gallery.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gallery.client.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === 'All' || gallery.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || gallery.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [galleries, searchTerm, categoryFilter, statusFilter]);

  // Paginated galleries
  const paginatedGalleries = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredGalleries.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredGalleries, currentPage]);

  const totalPages = useMemo(() => Math.ceil(filteredGalleries.length / ITEMS_PER_PAGE), [filteredGalleries.length]);

  // Statistics
  const stats = useMemo(() => ({
    total: galleries.length,
    totalPhotos: galleries.reduce((sum, g) => sum + g.photos, 0),
    published: galleries.filter(g => g.status === 'Published').length,
    processing: galleries.filter(g => g.status === 'Processing').length,
    draft: galleries.filter(g => g.status === 'Draft').length,
  }), [galleries]);

  // Handlers
  const handleDelete = useCallback((gallery) => {
    setGalleryToDelete(gallery);
    setShowDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (galleryToDelete) {
      setGalleries(prev => prev.filter(g => g.id !== galleryToDelete.id));
      addToast(`Gallery "${galleryToDelete.event}" deleted`, 'success');
      setGalleryToDelete(null);
    }
  }, [galleryToDelete, setGalleries, addToast]);

  const handleStatusChange = useCallback((galleryId, newStatus) => {
    setGalleries(prev => prev.map(g => 
      g.id === galleryId ? { ...g, status: newStatus } : g
    ));
    addToast(`Gallery status updated to ${newStatus}`, 'info');
  }, [setGalleries, addToast]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const getStatusStyle = useCallback((status) => {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG.Draft;
    return {
      backgroundColor: config.bg,
      color: config.color,
    };
  }, []);

  const handleViewGallery = useCallback((gallery) => {
    setSelectedGallery(gallery);
    addToast(`Opening gallery: ${gallery.event}`, 'info');
  }, []);

  return (
    <div className="admin-gallery">
      <div className="page-header">
        <div>
          <h1>Manage Gallery</h1>
          <p>Manage photo galleries and uploads</p>
        </div>
        <button className="btn-primary" onClick={() => setShowUploadModal(true)}>
          + Upload Gallery
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="gallery-summary">
        <div className="summary-card">
          <span className="summary-value">{stats.total}</span>
          <span className="summary-label">Total Galleries</span>
        </div>
        <div className="summary-card">
          <span className="summary-value">{stats.totalPhotos.toLocaleString()}</span>
          <span className="summary-label">Total Photos</span>
        </div>
        <div className="summary-card published">
          <span className="summary-value">{stats.published}</span>
          <span className="summary-label">Published</span>
        </div>
        <div className="summary-card processing">
          <span className="summary-value">{stats.processing}</span>
          <span className="summary-label">Processing</span>
        </div>
        <div className="summary-card draft">
          <span className="summary-value">{stats.draft}</span>
          <span className="summary-label">Drafts</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-wrapper">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search galleries..."
          />
        </div>
        
        <div className="filter-group">
          <label>Category:</label>
          <select 
            value={categoryFilter} 
            onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select 
            value={statusFilter} 
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
          >
            <option value="All">All Status</option>
            {Object.keys(STATUS_CONFIG).map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid">
        {paginatedGalleries.map(gallery => (
          <div key={gallery.id} className="gallery-item">
            <div className="gallery-thumbnail">
              <div className="placeholder-image">🖼️</div>
              <span className="photo-count">{gallery.photos} photos</span>
              <span 
                className="status-badge" 
                style={getStatusStyle(gallery.status)}
              >
                {gallery.status}
              </span>
            </div>

            <div className="gallery-info">
              <h3>{gallery.event}</h3>
              <p className="client">{gallery.client}</p>

              <div className="gallery-meta">
                <span className="category-badge">{gallery.category}</span>
                <span className="upload-date">📅 {gallery.uploadDate}</span>
              </div>

              <div className="gallery-actions">
                <button 
                  className="btn-action" 
                  onClick={() => handleViewGallery(gallery)}
                >
                  👁️ View
                </button>
                <button className="btn-action">
                  ✏️ Edit
                </button>
                <button 
                  className="btn-action btn-delete" 
                  onClick={() => handleDelete(gallery)}
                >
                  🗑️
                </button>
              </div>

              {/* Quick status change */}
              <div className="quick-status">
                <label>Quick Status:</label>
                <select 
                  value={gallery.status}
                  onChange={(e) => handleStatusChange(gallery.id, e.target.value)}
                >
                  {Object.keys(STATUS_CONFIG).map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
        {paginatedGalleries.length === 0 && (
          <div className="no-galleries">
            <span className="no-gallery-icon">🖼️</span>
            <p>No galleries found</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredGalleries.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Gallery"
        message={`Are you sure you want to delete "${galleryToDelete?.event}"? This will permanently remove all ${galleryToDelete?.photos} photos.`}
        confirmText="Delete"
        type="danger"
      />

      {/* Upload Modal */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Upload New Gallery"
        size="medium"
        footer={
          <>
            <button className="btn-cancel" onClick={() => setShowUploadModal(false)}>Cancel</button>
            <button className="btn-submit" onClick={() => { addToast('Gallery upload started', 'success'); setShowUploadModal(false); }}>
              Upload
            </button>
          </>
        }
      >
        <div className="upload-form">
          <div className="form-group">
            <label>Event Name *</label>
            <input type="text" placeholder="Enter event name" />
          </div>
          <div className="form-group">
            <label>Client Name *</label>
            <input type="text" placeholder="Enter client name" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select>
                {CATEGORIES.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select>
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Private">Private</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Upload Photos</label>
            <div className="upload-dropzone">
              <span className="dropzone-icon">📁</span>
              <p>Drag and drop photos here or click to browse</p>
              <input type="file" multiple accept="image/*" style={{ display: 'none' }} />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminGallery;