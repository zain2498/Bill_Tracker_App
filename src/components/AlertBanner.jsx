import React from 'react';
import { formatDate, getDaysUntil } from '../utils/dateUtils';

/**
 * Alert Banner Component
 * Displays important notifications and alerts
 */
const AlertBanner = ({ type = 'info', title, message, count, icon, action, onActionClick }) => {
  const typeStyles = {
    info: {
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      border: 'border-blue-400',
      text: 'text-blue-800 dark:text-blue-200',
      textSecondary: 'text-blue-700 dark:text-blue-300',
    },
    warning: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/30',
      border: 'border-yellow-400',
      text: 'text-yellow-800 dark:text-yellow-200',
      textSecondary: 'text-yellow-700 dark:text-yellow-300',
    },
    danger: {
      bg: 'bg-red-50 dark:bg-red-900/30',
      border: 'border-red-400',
      text: 'text-red-800 dark:text-red-200',
      textSecondary: 'text-red-700 dark:text-red-300',
    },
    success: {
      bg: 'bg-green-50 dark:bg-green-900/30',
      border: 'border-green-400',
      text: 'text-green-800 dark:text-green-200',
      textSecondary: 'text-green-700 dark:text-green-300',
    },
  };

  const style = typeStyles[type];

  return (
    <div className={`${style.bg} border-l-4 ${style.border} p-4 rounded-lg mb-4 shadow-sm`}>
      <div className="flex items-start">
        {icon && <span className="text-2xl mr-3 flex-shrink-0">{icon}</span>}
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <p className={`font-semibold ${style.text}`}>
              {count !== undefined && `${count} `}{title}
            </p>
            {action && onActionClick && (
              <button
                onClick={onActionClick}
                className={`text-sm font-medium ${style.textSecondary} hover:underline`}
              >
                {action}
              </button>
            )}
          </div>
          <p className={`text-sm ${style.textSecondary}`}>{message}</p>
        </div>
      </div>
    </div>
  );
};

/**
 * Bills Alert Component
 * Specialized alert for upcoming and overdue bills
 */
const BillsAlert = ({ upcomingBills, overdueBills, onViewClick }) => {
  return (
    <>
      {overdueBills.length > 0 && (
        <AlertBanner
          type="danger"
          icon="⚠️"
          count={overdueBills.length}
          title={`Overdue Bill${overdueBills.length > 1 ? 's' : ''}`}
          message="Please review and update immediately"
          action="View Bills"
          onActionClick={onViewClick}
        />
      )}

      {upcomingBills.length > 0 && (
        <AlertBanner
          type="warning"
          icon="⏰"
          count={upcomingBills.length}
          title={`Bill${upcomingBills.length > 1 ? 's' : ''} Due Soon`}
          message={`Next due: ${formatDate(upcomingBills[0].dueDate)} (${getDaysUntil(upcomingBills[0].dueDate)} days)`}
          action="View Bills"
          onActionClick={onViewClick}
        />
      )}
    </>
  );
};

export { AlertBanner, BillsAlert };
