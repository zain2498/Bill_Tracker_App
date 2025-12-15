import React from 'react';
import { useApp } from '../context/AppContext';

/**
 * Theme Toggle Component
 * Standalone toggle button for dark/light mode
 */
const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useApp();

  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex items-center justify-center p-3 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow-md ${className}`}
      aria-label="Toggle theme"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative w-6 h-6">
        {/* Sun icon */}
        <span 
          className={`absolute inset-0 flex items-center justify-center text-xl transition-all duration-300 ${
            theme === 'light' 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 rotate-90 scale-50'
          }`}
        >
          ☀️
        </span>
        
        {/* Moon icon */}
        <span 
          className={`absolute inset-0 flex items-center justify-center text-xl transition-all duration-300 ${
            theme === 'dark' 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 -rotate-90 scale-50'
          }`}
        >
          🌙
        </span>
      </div>
    </button>
  );
};

export default ThemeToggle;
