import React from 'react';

/**
 * Textarea Field Component
 * Reusable textarea with validation
 */
const TextareaField = ({ 
  label, 
  name, 
  value, 
  onChange, 
  onBlur,
  error, 
  touched,
  required = false,
  placeholder,
  rows = 3,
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
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        className={`w-full px-4 py-2 rounded-lg border ${
          hasError 
            ? 'border-red-500 focus:ring-red-500' 
            : 'border-gray-300 dark:border-gray-600 focus:ring-primary-500'
        } focus:ring-2 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none`}
        {...props}
      />
      {hasError && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default TextareaField;
