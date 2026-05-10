import React from 'react';
import Modal from './Modal';
import './ConfirmDialog.css';

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning' // 'warning', 'danger', 'info'
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="small"
      footer={
        <>
          <button 
            className="btn-cancel-dialog" 
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button 
            className={`btn-confirm btn-confirm-${type}`}
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </>
      }
    >
      <div className="confirm-dialog-content">
        <div className={`confirm-icon confirm-icon-${type}`}>
          {type === 'danger' ? '⚠️' : type === 'warning' ? '⚠️' : 'ℹ️'}
        </div>
        <p>{message}</p>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;