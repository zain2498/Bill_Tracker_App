import React from 'react';

/**
 * Date Picker Component
 * Specialized date input with calendar icon and formatting
 */
const DatePicker = ({ 
  label, 
  name, 
  value, 
  onChange, 
  onBlur,
  error, 
  touched,
  required = false,
  min,
  max,
  ...props 
}) => {
  const hasError = touched && error;

  return (
    <div className="mb-4">
      {label && (
        <label 
          htmlFor={name} 
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-500 dark:text-gray-400 text-xl">📅</span>
        </div>
        
        <input
          id={name}
          name={name}
          type="date"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          min={min}
          max={max}
          className={`w-full pl-12 pr-4 py-3 rounded-lg border ${
            hasError 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-gray-300 dark:border-gray-600 focus:ring-primary-500'
          } focus:ring-2 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all cursor-pointer`}
          {...props}
        />
      </div>
      
      {hasError && (
        <p className="mt-1 text-sm text-red-500 flex items-center">
          <span className="mr-1">⚠️</span>
          {error}
        </p>
      )}
    </div>
  );
};

export default DatePicker;
