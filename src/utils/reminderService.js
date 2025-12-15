/**
 * Reminder Service
 * Handles all notification and reminder logic for bills
 */

import { getDaysUntil, isPast, isToday } from './dateUtils';

const NOTIFICATION_HISTORY_KEY = 'billTracker_notificationHistory';

/**
 * Request notification permission from user
 * @returns {Promise<string>} Permission status ('granted', 'denied', 'default')
 */
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return 'denied';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission === 'denied') {
    return 'denied';
  }

  try {
    const permission = await Notification.requestPermission();
    console.log('Notification permission:', permission);
    return permission;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return 'denied';
  }
};

/**
 * Check if notifications are supported and permitted
 * @returns {boolean} True if notifications can be shown
 */
export const canShowNotifications = () => {
  return (
    'Notification' in window &&
    Notification.permission === 'granted'
  );
};

/**
 * Show a browser notification
 * @param {string} title - Notification title
 * @param {string} message - Notification message
 * @param {Object} options - Additional notification options
 * @returns {Notification|null} Notification instance or null
 */
export const showNotification = (title, message, options = {}) => {
  if (!canShowNotifications()) {
    console.warn('Notifications not available or not permitted');
    return null;
  }

  try {
    const notification = new Notification(title, {
      body: message,
      icon: '/logo192.png',
      badge: '/logo192.png',
      vibrate: [200, 100, 200],
      tag: options.tag || 'bill-reminder',
      requireInteraction: options.requireInteraction || false,
      ...options,
    });

    // Auto-close notification after 10 seconds unless requireInteraction is true
    if (!options.requireInteraction) {
      setTimeout(() => notification.close(), 10000);
    }

    // Handle notification click
    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    return notification;
  } catch (error) {
    console.error('Error showing notification:', error);
    return null;
  }
};

/**
 * Get notification history from localStorage
 * @returns {Object} Notification history object
 */
const getNotificationHistory = () => {
  try {
    const history = localStorage.getItem(NOTIFICATION_HISTORY_KEY);
    return history ? JSON.parse(history) : {};
  } catch (error) {
    console.error('Error reading notification history:', error);
    return {};
  }
};

/**
 * Save notification history to localStorage
 * @param {Object} history - Notification history object
 */
const saveNotificationHistory = (history) => {
  try {
    localStorage.setItem(NOTIFICATION_HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error saving notification history:', error);
  }
};

/**
 * Check if a bill was already notified today
 * @param {string} billId - Bill ID
 * @returns {boolean} True if bill was notified today
 */
const wasNotifiedToday = (billId) => {
  const history = getNotificationHistory();
  const lastNotified = history[billId];
  
  if (!lastNotified) return false;

  const lastNotifiedDate = new Date(lastNotified);
  const today = new Date();
  
  return (
    lastNotifiedDate.getDate() === today.getDate() &&
    lastNotifiedDate.getMonth() === today.getMonth() &&
    lastNotifiedDate.getFullYear() === today.getFullYear()
  );
};

/**
 * Mark a bill as notified
 * @param {string} billId - Bill ID
 */
const markAsNotified = (billId) => {
  const history = getNotificationHistory();
  history[billId] = new Date().toISOString();
  saveNotificationHistory(history);
};

/**
 * Check bills and categorize by due status
 * @param {Array} bills - Array of bill objects
 * @returns {Object} Categorized bills object
 */
export const checkDueBills = (bills) => {
  if (!bills || bills.length === 0) {
    return {
      overdue: [],
      dueToday: [],
      upcoming: [],
      all: [],
    };
  }

  const overdue = [];
  const dueToday = [];
  const upcoming = [];

  bills.forEach((bill) => {
    if (!bill.dueDate) return;

    if (isPast(bill.dueDate) && !isToday(bill.dueDate)) {
      overdue.push(bill);
    } else if (isToday(bill.dueDate)) {
      dueToday.push(bill);
    } else {
      const daysUntil = getDaysUntil(bill.dueDate);
      if (daysUntil > 0 && daysUntil <= 7) {
        upcoming.push(bill);
      }
    }
  });

  return {
    overdue: overdue.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)),
    dueToday: dueToday.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)),
    upcoming: upcoming.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)),
    all: [...overdue, ...dueToday, ...upcoming],
  };
};

/**
 * Trigger reminders for bills based on their due status
 * @param {Array} bills - Array of bill objects
 * @param {number} upcomingDays - Number of days ahead to notify (default: 3)
 * @returns {Object} Statistics about notifications sent
 */
export const triggerReminders = (bills, upcomingDays = 3) => {
  if (!canShowNotifications()) {
    console.log('Notifications not enabled');
    return {
      total: 0,
      overdue: 0,
      dueToday: 0,
      upcoming: 0,
      skipped: 0,
    };
  }

  const { overdue, dueToday, upcoming } = checkDueBills(bills);
  const stats = {
    total: 0,
    overdue: 0,
    dueToday: 0,
    upcoming: 0,
    skipped: 0,
  };

  // Notify for overdue bills
  overdue.forEach((bill) => {
    if (wasNotifiedToday(bill.id)) {
      stats.skipped++;
      return;
    }

    const daysOverdue = Math.abs(getDaysUntil(bill.dueDate));
    showNotification(
      `⚠️ Overdue Bill: ${bill.title}`,
      `This bill was due ${daysOverdue} day${daysOverdue > 1 ? 's' : ''} ago. Amount: $${bill.amount}`,
      {
        tag: `bill-overdue-${bill.id}`,
        requireInteraction: true,
      }
    );
    
    markAsNotified(bill.id);
    stats.overdue++;
    stats.total++;
  });

  // Notify for bills due today
  dueToday.forEach((bill) => {
    if (wasNotifiedToday(bill.id)) {
      stats.skipped++;
      return;
    }

    showNotification(
      `📅 Bill Due Today: ${bill.title}`,
      `Don't forget! Amount: $${bill.amount}`,
      {
        tag: `bill-today-${bill.id}`,
        requireInteraction: true,
      }
    );
    
    markAsNotified(bill.id);
    stats.dueToday++;
    stats.total++;
  });

  // Notify for upcoming bills (within specified days)
  upcoming.forEach((bill) => {
    const daysUntil = getDaysUntil(bill.dueDate);
    
    // Only notify if within upcomingDays threshold
    if (daysUntil > upcomingDays) {
      return;
    }

    if (wasNotifiedToday(bill.id)) {
      stats.skipped++;
      return;
    }

    showNotification(
      `⏰ Upcoming Bill: ${bill.title}`,
      `Due in ${daysUntil} day${daysUntil > 1 ? 's' : ''}. Amount: $${bill.amount}`,
      {
        tag: `bill-upcoming-${bill.id}`,
        requireInteraction: false,
      }
    );
    
    markAsNotified(bill.id);
    stats.upcoming++;
    stats.total++;
  });

  console.log('Reminder statistics:', stats);
  return stats;
};

/**
 * Schedule daily reminder check
 * Sets up an interval to check reminders at 9 AM daily
 * @param {Array} bills - Array of bill objects
 * @param {Function} getBillsCallback - Callback to get latest bills
 */
export const scheduleDailyReminders = (getBillsCallback) => {
  // Calculate time until next 9 AM
  const now = new Date();
  const next9AM = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    9, 0, 0
  );

  // If it's past 9 AM today, schedule for 9 AM tomorrow
  if (now.getHours() >= 9) {
    next9AM.setDate(next9AM.getDate() + 1);
  }

  const msUntil9AM = next9AM - now;

  // Initial check after first 9 AM
  const timeout = setTimeout(() => {
    const bills = getBillsCallback();
    triggerReminders(bills);

    // Set up daily interval
    const interval = setInterval(() => {
      const bills = getBillsCallback();
      triggerReminders(bills);
    }, 24 * 60 * 60 * 1000); // 24 hours

    // Store interval ID for cleanup
    window.reminderInterval = interval;
  }, msUntil9AM);

  // Store timeout ID for cleanup
  window.reminderTimeout = timeout;

  console.log(`Daily reminders scheduled. Next check at ${next9AM.toLocaleString()}`);
};

/**
 * Clear scheduled reminders
 */
export const clearScheduledReminders = () => {
  if (window.reminderTimeout) {
    clearTimeout(window.reminderTimeout);
    window.reminderTimeout = null;
  }
  if (window.reminderInterval) {
    clearInterval(window.reminderInterval);
    window.reminderInterval = null;
  }
  console.log('Scheduled reminders cleared');
};

/**
 * Clean up old notification history (older than 30 days)
 */
export const cleanupNotificationHistory = () => {
  try {
    const history = getNotificationHistory();
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const cleanedHistory = {};
    Object.entries(history).forEach(([billId, dateStr]) => {
      const notificationDate = new Date(dateStr);
      if (notificationDate > thirtyDaysAgo) {
        cleanedHistory[billId] = dateStr;
      }
    });

    saveNotificationHistory(cleanedHistory);
    console.log('Notification history cleaned up');
  } catch (error) {
    console.error('Error cleaning notification history:', error);
  }
};

/**
 * Get notification permission status
 * @returns {string} Permission status
 */
export const getNotificationPermission = () => {
  if (!('Notification' in window)) return 'unsupported';
  return Notification.permission;
};

export default {
  requestNotificationPermission,
  canShowNotifications,
  showNotification,
  checkDueBills,
  triggerReminders,
  scheduleDailyReminders,
  clearScheduledReminders,
  cleanupNotificationHistory,
  getNotificationPermission,
};
