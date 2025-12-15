import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useForm } from '../hooks/useCustomHooks';
import FormInput from '../components/FormInput';
import DatePicker from '../components/DatePicker';
import SelectField from '../components/SelectField';
import TextareaField from '../components/TextareaField';
import { formatDateForInput } from '../utils/dateUtils';

/**
 * Add/Edit Bill Page Component
 */
const AddBill = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addBill, updateBill } = useApp();
  
  // Check if editing existing bill
  const editingBill = location.state?.bill;
  const isEditing = !!editingBill;

  const [submitSuccess, setSubmitSuccess] = useState(false);

  const billCategories = [
    'Utilities',
    'Rent',
    'Insurance',
    'Internet',
    'Phone',
    'Subscription',
    'Other',
  ];

  // Validation function
  const validate = (values) => {
    const errors = {};

    if (!values.title.trim()) {
      errors.title = 'Title is required';
    }

    if (!values.amount) {
      errors.amount = 'Amount is required';
    } else if (parseFloat(values.amount) <= 0) {
      errors.amount = 'Amount must be greater than 0';
    }

    if (!values.dueDate) {
      errors.dueDate = 'Due date is required';
    }

    if (!values.category) {
      errors.category = 'Category is required';
    }

    return errors;
  };

  const initialValues = {
    title: editingBill?.title || '',
    amount: editingBill?.amount || '',
    dueDate: editingBill?.dueDate ? formatDateForInput(editingBill.dueDate) : '',
    category: editingBill?.category || '',
    notes: editingBill?.notes || '',
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, resetForm } = useForm(
    initialValues,
    validate
  );

  const onSubmit = async (formValues) => {
    try {
      if (isEditing) {
        await updateBill(editingBill.id, formValues);
      } else {
        await addBill(formValues);
      }
      
      setSubmitSuccess(true);
      resetForm();
      
      setTimeout(() => {
        navigate('/bills');
      }, 1000);
    } catch (error) {
      console.error('Error saving bill:', error);
      alert('Failed to save bill. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          {isEditing ? 'Edit Bill' : 'Add New Bill'}
        </h2>

        {submitSuccess && (
          <div className="mb-4 p-4 bg-green-50 dark:bg-green-900 border-l-4 border-green-400 rounded">
            <p className="text-green-800 dark:text-green-200">
              Bill {isEditing ? 'updated' : 'added'} successfully! Redirecting...
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
          <FormInput
            label="Bill Title"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.title}
            touched={touched.title}
            required
            placeholder="e.g., Electric Bill"
            icon="📋"
          />

          <FormInput
            label="Amount ($)"
            name="amount"
            type="number"
            value={values.amount}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.amount}
            touched={touched.amount}
            required
            placeholder="0.00"
            min="0"
            step="0.01"
            icon="💵"
          />

          <DatePicker
            label="Due Date"
            name="dueDate"
            value={values.dueDate}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.dueDate}
            touched={touched.dueDate}
            required
          />

          <SelectField
            label="Category"
            name="category"
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.category}
            touched={touched.category}
            required
            options={billCategories}
          />

          <TextareaField
            label="Notes"
            name="notes"
            value={values.notes}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Additional notes (optional)"
          />

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:shadow-lg active:scale-95 transition-all font-semibold text-lg"
            >
              {isEditing ? '✓ Update Bill' : '✓ Add Bill'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/bills')}
              className="px-6 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 transition-all font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBill;
