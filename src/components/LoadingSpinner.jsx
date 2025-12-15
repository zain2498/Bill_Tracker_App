import React from 'react';

/**
 * Loading Spinner Component
 */
const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-500"></div>
    </div>
  );
};

export default LoadingSpinner;
