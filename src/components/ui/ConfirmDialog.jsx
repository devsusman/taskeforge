import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', cancelText = 'Cancel', type = 'danger' }) => {
  const buttonClasses = {
    danger: 'btn-danger',
    warning: 'bg-amber-600 hover:bg-amber-700 text-white',
    info: 'btn-primary',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">{message}</p>
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <button onClick={onClose} className="btn-secondary">
          {cancelText}
        </button>
        <button onClick={onConfirm} className={`px-4 py-2 rounded-lg text-sm font-medium ${buttonClasses[type]}`}>
          {confirmText}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;