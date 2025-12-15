import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Bottom Navigation Component
 * Mobile-friendly navigation bar
 */
const BottomNav = () => {
  const navItems = [
    { path: '/', icon: '🏠', label: 'Home' },
    { path: '/bills', icon: '📋', label: 'Bills' },
    { path: '/expenses', icon: '💳', label: 'Expenses' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-lg border-t dark:border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-2">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center py-3 px-4 flex-1 transition-colors ${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-300'
                }`
              }
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
