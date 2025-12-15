import React from 'react';
import { formatCurrency } from '../utils/calculations';
import { getCurrentMonthYear } from '../utils/dateUtils';

/**
 * Summary Card Component
 * Displays financial summary with icon and value
 */
const SummaryCard = ({ title, value, icon, color, subtitle, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 ${
        onClick ? 'cursor-pointer hover:shadow-lg' : ''
      } transition-all duration-200`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center text-3xl shadow-sm`}>
          {icon}
        </div>
        {subtitle && (
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            {subtitle}
          </span>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
        {title}
      </h3>
      
      <p className="text-3xl font-bold text-gray-900 dark:text-white">
        {typeof value === 'number' ? formatCurrency(value) : value}
      </p>
    </div>
  );
};

/**
 * Monthly Summary Component
 * Complete dashboard summary widget
 */
const MonthlySummary = ({ totalExpenses, totalBills, expensesCount, billsCount }) => {
  const grandTotal = totalExpenses + totalBills;

  return (
    <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-2xl shadow-xl p-6 text-white mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm opacity-90 mb-1">{getCurrentMonthYear()}</p>
          <h2 className="text-3xl font-bold">{formatCurrency(grandTotal)}</h2>
          <p className="text-sm opacity-75 mt-1">Total this month</p>
        </div>
        <div className="text-5xl opacity-80">💰</div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/20">
        <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
          <p className="text-xs opacity-75 mb-1">Expenses</p>
          <p className="text-xl font-bold">{formatCurrency(totalExpenses)}</p>
          <p className="text-xs opacity-75 mt-1">{expensesCount} items</p>
        </div>
        <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
          <p className="text-xs opacity-75 mb-1">Bills</p>
          <p className="text-xl font-bold">{formatCurrency(totalBills)}</p>
          <p className="text-xs opacity-75 mt-1">{billsCount} items</p>
        </div>
      </div>
    </div>
  );
};

export { SummaryCard, MonthlySummary };
