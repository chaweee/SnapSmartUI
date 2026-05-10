import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import useLocalStorage from '../hooks/useLocalStorage';
import { formatCurrency } from '../constants';
import './AdminServices.css';

const INITIAL_PACKAGES = [
  {
    id: 1,
    name: 'Memories',
    price: 3500,
    description: 'Basic coverage for small events',
    features: [
      '2-3 hours coverage',
      '50+ edited photos',
      'Online gallery',
      'Digital download',
    ],
    popular: false,
    active: true,
  },
  {
    id: 2,
    name: 'Classic',
    price: 8500,
    description: 'Standard package for most events',
    features: [
      '4-6 hours coverage',
      '200+ edited photos',
      'Online gallery',
      'USB drive',
      'Print rights',
    ],
    popular: true,
    active: true,
  },
  {
    id: 3,
    name: 'Elegance',
    price: 15000,
    description: 'Premium coverage with extra features',
    features: [
      '8-10 hours coverage',
      '400+ edited photos',
      'Premium album',
      'Engagement session',
      'Second photographer',
    ],
    popular: false,
    active: true,
  },
  {
    id: 4,
    name: 'Royal',
    price: 30000,
    description: 'Ultimate all-inclusive package',
    features: [
      'Full day coverage',
      '800+ edited photos',
      'Luxury album',
      'Drone coverage',
      'Same-day preview',
      'Priority editing',
    ],
    popular: false,
    active: false,
  },
];

const AdminServices = () => {
  const { addToast } = useToast();

  const [packages, setPackages] = useLocalStorage(
    'snapsmart_packages',
    INITIAL_PACKAGES
  );

  const [showPackageModal, setShowPackageModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [formData, setFormData] = useState({});

  // Statistics
  const stats = useMemo(
    () => ({
      totalPackages: packages.length,
      activePackages: packages.filter((p) => p.active).length,
      featuredPackage:
        packages.find((p) => p.popular)?.name || 'None',
      averagePrice:
        packages.length > 0
          ? packages.reduce((sum, p) => sum + p.price, 0) /
            packages.length
          : 0,
    }),
    [packages]
  );

  // Edit package
  const handleEditPackage = useCallback((pkg) => {
    setEditingItem(pkg);
    setFormData(pkg);
    setShowPackageModal(true);
  }, []);

  // Delete package
  const handleDelete = useCallback((pkg) => {
    setItemToDelete(pkg);
    setShowDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (!itemToDelete) return;

    setPackages((prev) =>
      prev.filter((p) => p.id !== itemToDelete.id)
    );

    addToast('Package deleted successfully', 'success');
    setItemToDelete(null);
  }, [itemToDelete, setPackages, addToast]);

  // Save package
  const handleSavePackage = useCallback(() => {
    if (!formData.name || !formData.price) {
      addToast('Please fill in required fields', 'error');
      return;
    }

    if (editingItem) {
      setPackages((prev) =>
        prev.map((p) =>
          p.id === editingItem.id
            ? { ...formData, id: editingItem.id }
            : p
        )
      );

      addToast('Package updated successfully', 'success');
    } else {
      const newPackage = {
        ...formData,
        id:
          Math.max(...packages.map((p) => p.id), 0) + 1,
        popular: false,
        active: true,
      };

      setPackages((prev) => [...prev, newPackage]);

      addToast('Package added successfully', 'success');
    }

    setShowPackageModal(false);
    setEditingItem(null);
    setFormData({});
  }, [
    formData,
    editingItem,
    packages,
    setPackages,
    addToast,
  ]);

  // Set featured
  const handleSetPopular = useCallback(
    (packageId) => {
      setPackages((prev) =>
        prev.map((p) => ({
          ...p,
          popular: p.id === packageId,
        }))
      );

      addToast('Featured package updated', 'info');
    },
    [setPackages, addToast]
  );

  // Toggle active
  const handleToggleStatus = useCallback(
    (packageId) => {
      setPackages((prev) =>
        prev.map((p) =>
          p.id === packageId
            ? { ...p, active: !p.active }
            : p
        )
      );

      addToast('Package status updated', 'info');
    },
    [setPackages, addToast]
  );

  return (
    <div className="admin-services">
      <div className="page-header">
        <div>
          <h1>Photography Packages</h1>
          <p>
            Manage all photography packages and pricing
          </p>
        </div>

        
       
      </div>


      {/* Packages Grid */}
      <div className="packages-grid">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`package-card ${
              pkg.popular ? 'popular' : ''
            }`}
          >
            <div className="package-header">
              <div>
                <h3>{pkg.name}</h3>

                <div className="package-status">
                  <span
                    className={`status-badge ${
                      pkg.active ? 'active' : 'inactive'
                    }`}
                  >
                    {pkg.active ? 'ACTIVE' : 'INACTIVE'}
                  </span>

                  {pkg.popular && (
                    <span className="addon-badge">
                      ⭐ FEATURED
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="package-content">
              <div className="price">
                {formatCurrency(pkg.price)}
              </div>

              <p>{pkg.description}</p>

              <div
                style={{
                  marginTop: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                {pkg.features?.map((feature, idx) => (
                  <p key={idx}>✓ {feature}</p>
                ))}
              </div>
            </div>

            <div className="package-actions">
              <button
                className="btn-edit"
                onClick={() =>
                  handleEditPackage(pkg)
                }
              >
                ✏️ Edit
              </button>

              <button
                className="btn-edit"
                onClick={() =>
                  handleSetPopular(pkg.id)
                }
              >
                ⭐ Feature
              </button>

              <button
                className="btn-edit"
                onClick={() =>
                  handleToggleStatus(pkg.id)
                }
              >
                {pkg.active
                  ? '⏸️ Disable'
                  : '▶️ Enable'}
              </button>

              <button
                className="btn-delete"
                onClick={() => handleDelete(pkg)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Package Modal */}
      <Modal
        isOpen={showPackageModal}
        onClose={() => {
          setShowPackageModal(false);
          setEditingItem(null);
          setFormData({});
        }}
        title={
          editingItem
            ? 'Edit Package'
            : 'Add New Package'
        }
        size="medium"
        footer={
          <>
            <button
              className="btn-cancel"
              onClick={() => {
                setShowPackageModal(false);
                setEditingItem(null);
              }}
            >
              Cancel
            </button>

            <button
              className="btn-submit"
              onClick={handleSavePackage}
            >
              {editingItem
                ? 'Update Package'
                : 'Add Package'}
            </button>
          </>
        }
      >
        <div className="package-form">
          <div className="form-group">
            <label>Package Name *</label>

            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              placeholder="e.g. Classic"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (₱) *</label>

              <input
                type="number"
                value={formData.price || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    price: parseInt(
                      e.target.value
                    ),
                  }))
                }
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>

            <input
              type="text"
              value={formData.description || ''}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Brief description"
            />
          </div>

          <div className="form-group">
            <label>
              Features (one per line)
            </label>

            <textarea
              value={
                formData.features?.join('\n') ||
                ''
              }
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  features: e.target.value
                    .split('\n')
                    .filter((f) => f.trim()),
                }))
              }
              rows="5"
              placeholder="Enter features"
            />
          </div>
        </div>
      </Modal>

      {/* Delete Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() =>
          setShowDeleteDialog(false)
        }
        onConfirm={handleDeleteConfirm}
        title="Delete Package"
        message={`Are you sure you want to delete "${itemToDelete?.name}"?`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default AdminServices;