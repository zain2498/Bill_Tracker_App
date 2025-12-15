import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BillCard from '../components/BillCard';
import EmptyState from '../components/EmptyState';
import { sortByDate } from '../utils/dateUtils';

/**
 * Bills List Page Component
 * Displays all bills with filtering and sorting
 */
const BillsList = () => {
  const navigate = useNavigate();
  const { bills, deleteBill } = useApp();
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  const categories = ['all', 'Utilities', 'Rent', 'Insurance', 'Internet', 'Phone', 'Subscription', 'Other'];

  // Filter and sort bills
  const filteredAndSortedBills = useMemo(() => {
    let result = [...bills];

    // Filter by category
    if (filterCategory !== 'all') {
      result = result.filter(bill => bill.category === filterCategory);
    }

    // Sort by due date
    result = sortByDate(result, 'dueDate');
    
    if (sortOrder === 'desc') {
      result.reverse();
    }

    return result;
  }, [bills, filterCategory, sortOrder]);

  const handleEdit = (bill) => {
    navigate('/add-bill', { state: { bill } });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      try {
        await deleteBill(id);
      } catch (error) {
        alert('Failed to delete bill. Please try again.');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Bills ({filteredAndSortedBills.length})
        </h2>
        <button
          onClick={() => navigate('/add-bill')}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium flex items-center space-x-2"
        >
          <span>➕</span>
          <span className="hidden sm:inline">Add Bill</span>
        </button>
      </div>

      {/* Filters */}
      {bills.length > 0 && (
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
                Sort by Due Date
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-500 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="asc">Earliest First</option>
                <option value="desc">Latest First</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Bills Grid */}
      {filteredAndSortedBills.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAndSortedBills.map((bill) => (
            <BillCard
              key={bill.id}
              bill={bill}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="📋"
          title={bills.length === 0 ? "No bills yet" : "No bills found"}
          description={
            bills.length === 0
              ? "Start tracking your bills by adding your first bill."
              : "Try adjusting your filters to see more bills."
          }
          actionLabel={bills.length === 0 ? "Add First Bill" : undefined}
          onAction={bills.length === 0 ? () => navigate('/add-bill') : undefined}
        />
      )}
    </div>
  );
};

export default BillsList;
