import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ExpenseCard from '../components/ExpenseCard';
import EmptyState from '../components/EmptyState';
import { sortByDate } from '../utils/dateUtils';

/**
 * Expenses List Page Component
 * Displays all expenses with filtering and sorting
 */
const ExpensesList = () => {
  const navigate = useNavigate();
  const { expenses, deleteExpense } = useApp();
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');

  const categories = ['all', 'Food', 'Transport', 'Shopping', 'Entertainment', 'Healthcare', 'Education', 'Bills', 'Rent' ,'Other'];

  // Filter and sort expenses
  const filteredAndSortedExpenses = useMemo(() => {
    let result = [...expenses];

    // Filter by category
    if (filterCategory !== 'all') {
      result = result.filter(expense => expense.category === filterCategory);
    }

    // Sort by date
    result = sortByDate(result, 'date');
    
    if (sortOrder === 'desc') {
      result.reverse();
    }

    return result;
  }, [expenses, filterCategory, sortOrder]);

  const handleEdit = (expense) => {
    navigate('/add-expense', { state: { expense } });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
      } catch (error) {
        alert('Failed to delete expense. Please try again.');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Expenses ({filteredAndSortedExpenses.length})
        </h2>
        <button
          onClick={() => navigate('/add-expense')}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium flex items-center space-x-2"
        >
          <span>➕</span>
          <span className="hidden sm:inline">Add Expense</span>
        </button>
      </div>

      {/* Filters */}
      {expenses.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Filter by Category
              </label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sort by Date
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Expenses Grid */}
      {filteredAndSortedExpenses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAndSortedExpenses.map((expense) => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="💳"
          title={expenses.length === 0 ? "No expenses yet" : "No expenses found"}
          description={
            expenses.length === 0
              ? "Start tracking your expenses by adding your first expense."
              : "Try adjusting your filters to see more expenses."
          }
          actionLabel={expenses.length === 0 ? "Add First Expense" : undefined}
          onAction={expenses.length === 0 ? () => navigate('/add-expense') : undefined}
        />
      )}
    </div>
  );
};

export default ExpensesList;
