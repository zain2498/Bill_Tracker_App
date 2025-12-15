import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Floating Action Button Component
 * Reusable FAB for quick actions
 */
const FloatingActionButton = ({ to, icon, label, onClick, position = 'bottom-right' }) => {
  const positionClasses = {
    'bottom-right': 'bottom-20 right-6',
    'bottom-left': 'bottom-20 left-6',
    'bottom-center': 'bottom-20 left-1/2 transform -translate-x-1/2',
  };

  const buttonContent = (
    <>
      <span className="text-2xl">{icon}</span>
      {label && (
        <span className="ml-2 font-medium hidden sm:inline">{label}</span>
      )}
    </>
  );

  const buttonClasses = `
    fixed ${positionClasses[position]} z-40
    flex items-center justify-center
    px-6 py-4 
    bg-gradient-to-r from-primary-500 to-primary-600 
    text-white rounded-full shadow-lg 
    hover:shadow-xl hover:scale-110 
    active:scale-95
    transition-all duration-200
    group
  `;

  if (to) {
    return (
      <Link to={to} className={buttonClasses}>
        {buttonContent}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={buttonClasses}>
      {buttonContent}
    </button>
  );
};

export default FloatingActionButton;
