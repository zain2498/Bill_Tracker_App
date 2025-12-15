import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/apiService';
import {
  getSettings,
  saveSettings,
  getTheme,
  saveTheme,
} from '../utils/storage';
import {
  requestNotificationPermission,
  checkDueBills,
  triggerReminders,
  scheduleDailyReminders,
  clearScheduledReminders,
  cleanupNotificationHistory,
} from '../utils/reminderService';

const AppContext = createContext();

/**
 * Custom hook to use the App Context
 * @returns {Object} Context value
 */
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

/**
 * App Context Provider Component
 * Manages global state for bills, expenses, settings, and theme
 */
export const AppProvider = ({ children }) => {
  const [bills, setBills] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [settings, setSettings] = useState({
    notificationsEnabled: false,
    notificationDays: 3,
    currency: 'USD',
  });
  const [theme, setTheme] = useState('light');
  const [isLoading, setIsLoading] = useState(true);
  const [billStatus, setBillStatus] = useState({
    overdue: [],
    dueToday: [],
    upcoming: [],
    all: [],
  });

  // Load data from API on mount
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Load bills and expenses from API
        const [loadedBills, loadedExpenses] = await Promise.all([
          api.bills.getAll(),
          api.expenses.getAll(),
        ]);

        // Load settings and theme from localStorage (kept local)
        const loadedSettings = getSettings();
        const loadedTheme = getTheme();

        setBills(loadedBills);
        setExpenses(loadedExpenses);
        setSettings(loadedSettings);
        setTheme(loadedTheme);

        // Check bill status
        const status = checkDueBills(loadedBills);
        setBillStatus(status);

        // Request notification permission on first load
        const hasRequestedPermission = localStorage.getItem('notificationPermissionRequested');
        if (!hasRequestedPermission) {
          await requestNotificationPermission();
          localStorage.setItem('notificationPermissionRequested', 'true');
        }

        // Trigger reminders on app start if notifications are enabled
        if (loadedSettings.notificationsEnabled) {
          setTimeout(() => {
            triggerReminders(loadedBills, loadedSettings.notificationDays || 3);
          }, 2000); // Delay to avoid overwhelming on startup
        }

        // Clean up old notification history
        cleanupNotificationHistory();
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Update bill status whenever bills change
  useEffect(() => {
    const status = checkDueBills(bills);
    setBillStatus(status);
  }, [bills]);

  // Schedule daily reminders
  useEffect(() => {
    if (!settings.notificationsEnabled) {
      clearScheduledReminders();
      return;
    }

    // Schedule daily reminder checks
    scheduleDailyReminders(() => bills);

    return () => {
      clearScheduledReminders();
    };
  }, [bills, settings.notificationsEnabled]);

  // Bill CRUD operations
  const addBill = useCallback(async (bill) => {
    try {
      const newBill = await api.bills.create(bill);
      const updatedBills = [...bills, newBill];
      setBills(updatedBills);
      return newBill;
    } catch (error) {
      console.error('Error adding bill:', error);
      throw error;
    }
  }, [bills]);

  const updateBill = useCallback(async (id, updatedData) => {
    try {
      const updatedBill = await api.bills.update(id, updatedData);
      const updatedBills = bills.map((bill) =>
        bill.id === id ? updatedBill : bill
      );
      setBills(updatedBills);
    } catch (error) {
      console.error('Error updating bill:', error);
      throw error;
    }
  }, [bills]);

  const deleteBill = useCallback(async (id) => {
    try {
      await api.bills.delete(id);
      const updatedBills = bills.filter((bill) => bill.id !== id);
      setBills(updatedBills);
    } catch (error) {
      console.error('Error deleting bill:', error);
      throw error;
    }
  }, [bills]);

  // Expense CRUD operations
  const addExpense = useCallback(async (expense) => {
    try {
      const newExpense = await api.expenses.create(expense);
      const updatedExpenses = [...expenses, newExpense];
      setExpenses(updatedExpenses);
      return newExpense;
    } catch (error) {
      console.error('Error adding expense:', error);
      throw error;
    }
  }, [expenses]);

  const updateExpense = useCallback(async (id, updatedData) => {
    try {
      const updatedExpense = await api.expenses.update(id, updatedData);
      const updatedExpenses = expenses.map((expense) =>
        expense.id === id ? updatedExpense : expense
      );
      setExpenses(updatedExpenses);
    } catch (error) {
      console.error('Error updating expense:', error);
      throw error;
    }
  }, [expenses]);

  const deleteExpense = useCallback(async (id) => {
    try {
      await api.expenses.delete(id);
      const updatedExpenses = expenses.filter((expense) => expense.id !== id);
      setExpenses(updatedExpenses);
    } catch (error) {
      console.error('Error deleting expense:', error);
      throw error;
    }
  }, [expenses]);

  // Settings operations
  const updateSettings = useCallback((newSettings) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    saveSettings(updated);
  }, [settings]);

  // Theme operations
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    saveTheme(newTheme);
  }, [theme]);

  // Manual reminder check function
  const checkRemindersNow = useCallback(() => {
    if (!settings.notificationsEnabled) {
      console.log('Notifications are disabled');
      return;
    }
    
    const stats = triggerReminders(bills, settings.notificationDays || 3);
    console.log('Manual reminder check completed:', stats);
    return stats;
  }, [bills, settings]);

  const value = {
    bills,
    expenses,
    settings,
    theme,
    isLoading,
    billStatus,
    addBill,
    updateBill,
    deleteBill,
    addExpense,
    updateExpense,
    deleteExpense,
    updateSettings,
    toggleTheme,
    checkRemindersNow
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};