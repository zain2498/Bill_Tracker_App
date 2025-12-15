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
 * Add/Edit Expense Page Component
 */
const AddExpense = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addExpense, updateExpense } = useApp();
  
  // Check if editing existing expense
  const editingExpense = location.state?.expense;
  const isEditing = !!editingExpense;

  const [submitSuccess, setSubmitSuccess] = useState(false);

  const expenseCategories = [
    'Food',
    'Transport',
    'Shopping',
    'Entertainment',
    'Healthcare',
    'Education',
    'Bills',
    'Rent',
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

    if (!values.date) {
      errors.date = 'Date is required';
    }

    if (!values.category) {
      errors.category = 'Category is required';
    }

    return errors;
  };

  const initialValues = {
    title: editingExpense?.title || '',
    amount: editingExpense?.amount || '',
    date: editingExpense?.date ? formatDateForInput(editingExpense.date) : formatDateForInput(new Date()),
    category: editingExpense?.category || '',
    notes: editingExpense?.notes || '',
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, resetForm } = useForm(
    initialValues,
    validate
  );

  const onSubmit = async (formValues) => {
    try {
      if (isEditing) {
        await updateExpense(editingExpense.id, formValues);
      } else {
        await addExpense(formValues);
      }
      
      setSubmitSuccess(true);
      resetForm();
      
      setTimeout(() => {
        navigate('/expenses');
      }, 1000);
    } catch (error) {
      console.error('Error saving expense:', error);
      alert('Failed to save expense. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          {isEditing ? 'Edit Expense' : 'Add New Expense'}
        </h2>

        {submitSuccess && (
          <div className="mb-4 p-4 bg-green-50 dark:bg-green-900 border-l-4 border-green-400 rounded">
            <p className="text-green-800 dark:text-green-200">
              Expense {isEditing ? 'updated' : 'added'} successfully! Redirecting...
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
          <FormInput
            label="Expense Title"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.title}
            touched={touched.title}
            required
            placeholder="e.g., Grocery Shopping"
            icon="💳"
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
            label="Date"
            name="date"
            value={values.date}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.date}
            touched={touched.date}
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
            options={expenseCategories}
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
              {isEditing ? '✓ Update Expense' : '✓ Add Expense'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/expenses')}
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

export default AddExpense;
