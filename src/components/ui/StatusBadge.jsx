import React from 'react';
import { getStatusColor, statusLabels } from '../../utils/helpers';

const StatusBadge = ({ status, className = '' }) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(status)} ${className}`}>
      {statusLabels[status] || status}
    </span>
  );
};

export default StatusBadge;