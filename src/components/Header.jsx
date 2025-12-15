import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

/**
 * Header Component
 * Displays app title and theme toggle
 */
const Header = () => {
  const { theme, toggleTheme } = useApp();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.includes('add-bill')) return 'Add Bill';
    if (path.includes('bills')) return 'Bills';
    if (path.includes('add-expense')) return 'Add Expense';
    if (path.includes('expenses')) return 'Expenses';
    if (path.includes('settings')) return 'Settings';
    return 'Bill Tracker';
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white hidden sm:block">
              {getPageTitle()}
            </h1>
          </Link>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <span className="text-xl">🌙</span>
          ) : (
            <span className="text-xl">☀️</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
