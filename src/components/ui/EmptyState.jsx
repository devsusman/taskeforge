import React from 'react';
import { FolderOpen } from 'lucide-react';

const EmptyState = ({ title = 'No items found', description = 'Get started by creating a new item.', icon: Icon = FolderOpen, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
        <Icon className="w-8 h-8 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 max-w-sm">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;