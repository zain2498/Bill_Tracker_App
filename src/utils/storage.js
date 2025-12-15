/**
 * LocalStorage utility functions for data persistence
 */

const STORAGE_KEYS = {
  BILLS: 'billTracker_bills',
  EXPENSES: 'billTracker_expenses',
  SETTINGS: 'billTracker_settings',
  THEME: 'billTracker_theme',
};

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {*} data - Data to save (will be JSON stringified)
 * @returns {boolean} Success status
 */
export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

/**
 * Get data from localStorage
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if key doesn't exist
 * @returns {*} Parsed data or default value
 */
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} Success status
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
};

/**
 * Clear all app data from localStorage
 * @returns {boolean} Success status
 */
export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Bills operations
export const saveBills = (bills) => saveToStorage(STORAGE_KEYS.BILLS, bills);
export const getBills = () => getFromStorage(STORAGE_KEYS.BILLS, []);

// Expenses operations
export const saveExpenses = (expenses) => saveToStorage(STORAGE_KEYS.EXPENSES, expenses);
export const getExpenses = () => getFromStorage(STORAGE_KEYS.EXPENSES, []);

// Settings operations
export const saveSettings = (settings) => saveToStorage(STORAGE_KEYS.SETTINGS, settings);
export const getSettings = () => getFromStorage(STORAGE_KEYS.SETTINGS, {
  notificationsEnabled: false,
  notificationDays: 3,
  currency: 'USD',
});

// Theme operations
export const saveTheme = (theme) => saveToStorage(STORAGE_KEYS.THEME, theme);
export const getTheme = () => getFromStorage(STORAGE_KEYS.THEME, 'light');

/**
 * Export all data as JSON for backup
 * @returns {Object} All stored data
 */
export const exportData = () => {
  return {
    bills: getBills(),
    expenses: getExpenses(),
    settings: getSettings(),
    theme: getTheme(),
    exportDate: new Date().toISOString(),
  };
};

/**
 * Import data from backup
 * @param {Object} data - Data to import
 * @returns {boolean} Success status
 */
export const importData = (data) => {
  try {
    if (data.bills) saveBills(data.bills);
    if (data.expenses) saveExpenses(data.expenses);
    if (data.settings) saveSettings(data.settings);
    if (data.theme) saveTheme(data.theme);
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
};

/**
 * Check if localStorage is available
 * @returns {boolean} True if localStorage is available
 */
export const isStorageAvailable = () => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    return false;
  }
};

export default STORAGE_KEYS;
