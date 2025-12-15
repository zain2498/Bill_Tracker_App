/**
 * Notification utility functions for browser notifications
 */

/**
 * Request notification permission from user
 * @returns {Promise<string>} Permission status
 */
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return 'denied';
  }

  try {
    const permission = await Notification.requestPermission();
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
 * @param {Object} options - Notification options
 * @returns {Notification|null} Notification instance or null
 */
export const showNotification = (title, options = {}) => {
  if (!canShowNotifications()) {
    console.warn('Notifications not available or not permitted');
    return null;
  }

  try {
    const notification = new Notification(title, {
      icon: '/logo192.png',
      badge: '/logo192.png',
      ...options,
    });

    return notification;
  } catch (error) {
    console.error('Error showing notification:', error);
    return null;
  }
};

/**
 * Show notification for upcoming bill
 * @param {Object} bill - Bill object
 * @param {number} daysUntil - Days until due date
 */
export const notifyUpcomingBill = (bill, daysUntil) => {
  const title = daysUntil === 0 
    ? `Bill Due Today: ${bill.title}`
    : `Upcoming Bill: ${bill.title}`;
  
  const body = daysUntil === 0
    ? `Amount: $${bill.amount} - Due today!`
    : `Amount: $${bill.amount} - Due in ${daysUntil} day${daysUntil > 1 ? 's' : ''}`;

  showNotification(title, {
    body,
    tag: `bill-${bill.id}`,
    requireInteraction: daysUntil === 0,
  });
};

/**
 * Get notification permission status
 * @returns {string} Permission status
 */
export const getNotificationPermission = () => {
  if (!('Notification' in window)) return 'unsupported';
  return Notification.permission;
};
