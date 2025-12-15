import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { requestNotificationPermission, getNotificationPermission } from '../utils/notifications';
import { exportData, importData, clearAllStorage } from '../utils/storage';

/**
 * Settings Page Component
 * Manage app settings and preferences
 */
const Settings = () => {
  const { settings, updateSettings, theme, toggleTheme, checkRemindersNow } = useApp();
  const [notificationPermission, setNotificationPermission] = useState(
    getNotificationPermission()
  );
  const [showImportExport, setShowImportExport] = useState(false);
  const [reminderCheckResult, setReminderCheckResult] = useState(null);

  const handleNotificationToggle = async () => {
    if (!settings.notificationsEnabled) {
      const permission = await requestNotificationPermission();
      setNotificationPermission(permission);
      
      if (permission === 'granted') {
        updateSettings({ notificationsEnabled: true });
      } else {
        alert('Please enable notifications in your browser settings to use this feature.');
      }
    } else {
      updateSettings({ notificationsEnabled: false });
    }
  };

  const handleNotificationDaysChange = (e) => {
    const days = parseInt(e.target.value);
    updateSettings({ notificationDays: days });
  };

  const handleCheckReminders = () => {
    const stats = checkRemindersNow();
    if (stats) {
      setReminderCheckResult(stats);
      setTimeout(() => setReminderCheckResult(null), 5000);
    }
  };

  const handleExportData = () => {
    try {
      const data = exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bill-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export data. Please try again.');
    }
  };

  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (importData(data)) {
          alert('Data imported successfully! Please refresh the page.');
          window.location.reload();
        } else {
          alert('Failed to import data. Please check the file format.');
        }
      } catch (error) {
        console.error('Import failed:', error);
        alert('Failed to import data. Invalid file format.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to delete ALL data? This cannot be undone!')) {
      if (window.confirm('This will permanently delete all bills and expenses. Continue?')) {
        clearAllStorage();
        alert('All data has been cleared. The page will now reload.');
        window.location.reload();
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-24">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Settings
      </h2>

      {/* Appearance Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Appearance
        </h3>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-700 dark:text-gray-300">
              Dark Mode
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Toggle between light and dark themes
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              theme === 'dark' ? 'bg-primary-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Notifications
        </h3>

        {notificationPermission === 'unsupported' && (
          <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-400 rounded">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              Your browser does not support notifications.
            </p>
          </div>
        )}

        {notificationPermission === 'denied' && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border-l-4 border-red-400 rounded">
            <p className="text-sm text-red-800 dark:text-red-200">
              Notifications are blocked. Please enable them in your browser settings.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-medium text-gray-700 dark:text-gray-300">
              Bill Reminders
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Get notified about upcoming bills
            </p>
          </div>
          <button
            onClick={handleNotificationToggle}
            disabled={notificationPermission === 'unsupported'}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              settings.notificationsEnabled ? 'bg-primary-600' : 'bg-gray-300'
            } ${notificationPermission === 'unsupported' ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                settings.notificationsEnabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {settings.notificationsEnabled && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Notify me {settings.notificationDays} days before due date
              </label>
              <input
                type="range"
                min="1"
                max="7"
                value={settings.notificationDays}
                onChange={handleNotificationDaysChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>1 day</span>
                <span>7 days</span>
              </div>
            </div>

            <button
              onClick={handleCheckReminders}
              className="w-full px-4 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium"
            >
              🔔 Check Reminders Now
            </button>

            {reminderCheckResult && (
              <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/30 border-l-4 border-green-400 rounded text-sm">
                <p className="text-green-800 dark:text-green-200 font-semibold mb-1">
                  Reminders Checked!
                </p>
                <p className="text-green-700 dark:text-green-300">
                  Sent: {reminderCheckResult.total} | Skipped: {reminderCheckResult.skipped}
                </p>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Overdue: {reminderCheckResult.overdue} | Today: {reminderCheckResult.dueToday} | Upcoming: {reminderCheckResult.upcoming}
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Data Management Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Data Management
        </h3>

        <button
          onClick={() => setShowImportExport(!showImportExport)}
          className="w-full mb-4 px-4 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium"
        >
          {showImportExport ? 'Hide' : 'Show'} Import/Export Options
        </button>

        {showImportExport && (
          <div className="space-y-3 mb-4">
            <button
              onClick={handleExportData}
              className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
            >
              📥 Export Data (Backup)
            </button>

            <label className="block w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium text-center cursor-pointer">
              📤 Import Data (Restore)
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
              />
            </label>
          </div>
        )}

        <button
          onClick={handleClearData}
          className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
        >
          🗑️ Clear All Data
        </button>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          Warning: This action cannot be undone
        </p>
      </div>

      {/* App Info Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          About
        </h3>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <p><strong>Version:</strong> 1.0.0</p>
          <p><strong>Storage:</strong> LocalStorage (Browser)</p>
          <p><strong>PWA:</strong> Enabled</p>
          <p className="pt-2 border-t dark:border-gray-700">
            Bill Reminder & Expense Tracker - A Progressive Web App for managing your finances
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
