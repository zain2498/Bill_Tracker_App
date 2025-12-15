import React from 'react';
import { formatDate, getDaysUntil, isPast } from '../utils/dateUtils';
import { formatCurrency } from '../utils/calculations';

/**
 * Bill Card Component
 * Displays bill information in a card format
 */
const BillCard = ({ bill, onEdit, onDelete }) => {
  const daysUntil = getDaysUntil(bill.dueDate);
  const isOverdue = isPast(bill.dueDate);

  const getStatusColor = () => {
    if (isOverdue) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    if (daysUntil <= 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
  };

  const getStatusText = () => {
    if (isOverdue) return 'Overdue';
    if (daysUntil === 0) return 'Due Today';
    if (daysUntil === 1) return 'Due Tomorrow';
    return `Due in ${daysUntil} days`;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Utilities: '⚡',
      Rent: '🏠',
      Insurance: '🛡️',
      Internet: '📡',
      Phone: '📱',
      Subscription: '📺',
      Other: '📄',
    };
    return icons[category] || '📄';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getCategoryIcon(bill.category)}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {bill.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {bill.category}
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor()}`}>
          {getStatusText()}
        </span>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {formatCurrency(bill.amount)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Due: {formatDate(bill.dueDate)}
          </p>
        </div>
      </div>

      {bill.notes && (
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 p-2 bg-gray-50 dark:bg-gray-700 rounded">
          {bill.notes}
        </p>
      )}

      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(bill)}
          className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(bill.id)}
          className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BillCard;
