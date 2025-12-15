/**
 * Date utility functions for bill and expense management
 */

/**
 * Format a date to a readable string (e.g., "Jan 15, 2024")
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Format a date to ISO string for input fields (YYYY-MM-DD)
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} ISO formatted date string
 */
export const formatDateForInput = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

/**
 * Check if a date is today
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if date is today
 */
export const isToday = (date) => {
  const today = new Date();
  const checkDate = new Date(date);
  return (
    checkDate.getDate() === today.getDate() &&
    checkDate.getMonth() === today.getMonth() &&
    checkDate.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if a date is in the past
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if date is in the past
 */
export const isPast = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < today;
};

/**
 * Check if a date is within the next N days
 * @param {Date|string} date - Date to check
 * @param {number} days - Number of days to check ahead
 * @returns {boolean} True if date is within the specified days
 */
export const isWithinDays = (date, days) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  const diffTime = checkDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays >= 0 && diffDays <= days;
};

/**
 * Get the number of days until a date
 * @param {Date|string} date - Target date
 * @returns {number} Number of days (negative if past)
 */
export const getDaysUntil = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  const diffTime = targetDate - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Get the current month and year
 * @returns {string} Current month and year (e.g., "January 2024")
 */
export const getCurrentMonthYear = () => {
  const now = new Date();
  return now.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long' 
  });
};

/**
 * Check if a date is in the current month
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if date is in current month
 */
export const isCurrentMonth = (date) => {
  const now = new Date();
  const checkDate = new Date(date);
  return (
    checkDate.getMonth() === now.getMonth() &&
    checkDate.getFullYear() === now.getFullYear()
  );
};

/**
 * Get start and end dates of current month
 * @returns {Object} Object with startDate and endDate
 */
export const getCurrentMonthRange = () => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return { startDate, endDate };
};

/**
 * Sort dates in ascending order
 * @param {Array} items - Array of objects with date property
 * @param {string} dateKey - Key name for date property
 * @returns {Array} Sorted array
 */
export const sortByDate = (items, dateKey = 'date') => {
  return [...items].sort((a, b) => new Date(a[dateKey]) - new Date(b[dateKey]));
};

/**
 * Get relative time string (e.g., "3 days ago", "in 2 days")
 * @param {Date|string} date - Date to compare
 * @returns {string} Relative time string
 */
export const getRelativeTime = (date) => {
  const days = getDaysUntil(date);
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  if (days > 1) return `In ${days} days`;
  if (days < -1) return `${Math.abs(days)} days ago`;
  
  return formatDate(date);
};
