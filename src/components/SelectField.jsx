import React from 'react';

/**
 * Select Field Component
 * Reusable dropdown select with validation
 */
const SelectField = ({ 
  label, 
  name, 
  value, 
  onChange, 
  onBlur,
  error, 
  touched,
  required = false,
  options = [],
  ...props 
}) => {
  const hasError = touched && error;

  return (
    <div className="mb-4">
      <label 
        htmlFor={name} 
        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full px-4 py-2 rounded-lg border ${
          hasError 
            ? 'border-red-500 focus:ring-red-500' 
            : 'border-gray-300 dark:border-gray-600 focus:ring-primary-500'
        } focus:ring-2 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
        {...props}
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {hasError && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default SelectField;
