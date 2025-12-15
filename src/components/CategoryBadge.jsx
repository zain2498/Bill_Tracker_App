import React from 'react';

/**
 * Category Badge Component
 * Displays category with icon and color coding
 */
const CategoryBadge = ({ category, type = 'bill', size = 'md' }) => {
  const billCategories = {
    Utilities: { icon: '⚡', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
    Rent: { icon: '🏠', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
    Insurance: { icon: '🛡️', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
    Internet: { icon: '📡', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
    Phone: { icon: '📱', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
    Subscription: { icon: '📺', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' },
    Other: { icon: '📄', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200' },
  };

  const expenseCategories = {
    Food: { icon: '🍔', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
    Transport: { icon: '🚗', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
    Shopping: { icon: '🛍️', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
    Entertainment: { icon: '🎬', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
    Healthcare: { icon: '⚕️', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
    Education: { icon: '📚', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
    Bills: { icon: '📄', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
    Rent: { icon: '🏠', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
  };

  const categories = type === 'bill' ? billCategories : expenseCategories;
  const categoryData = categories[category] || categories.Other;

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={`inline-flex items-center space-x-1 rounded-full font-semibold ${categoryData.color} ${sizeClasses[size]}`}>
      <span>{categoryData.icon}</span>
      <span>{category}</span>
    </span>
  );
};

export default CategoryBadge;
