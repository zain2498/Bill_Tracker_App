import React from 'react';
import { formatDate } from '../utils/dateUtils';
import { formatCurrency } from '../utils/calculations';

/**
 * Expense Card Component
 * Displays expense information in a card format
 */
const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const getCategoryIcon = (category) => {
    const icons = {
      Food: '🍔',
      Transport: '🚗',
      Shopping: '🛍️',
      Entertainment: '🎬',
      Healthcare: '⚕️',
      Education: '📚',
      Bills: '📄',
      Other: '💼',
    };
    return icons[category] || '💼';
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      Transport: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      Shopping: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      Entertainment: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      Healthcare: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      Education: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Bills: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      Other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    return colors[category] || colors.Other;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getCategoryIcon(expense.category)}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {expense.title}
            </h3>
            <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-semibold ${getCategoryColor(expense.category)}`}>
              {expense.category}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {formatCurrency(expense.amount)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {formatDate(expense.date)}
          </p>
        </div>
      </div>

      {expense.notes && (
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 p-2 bg-gray-50 dark:bg-gray-700 rounded">
          {expense.notes}
        </p>
      )}

      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(expense)}
          className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseCard;
