import React from 'react';
import { getPriorityColor, priorityLabels } from '../../utils/helpers';

const PriorityBadge = ({ priority, className = '' }) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(priority)} ${className}`}>
      {priorityLabels[priority] || priority}
    </span>
  );
};

export default PriorityBadge;