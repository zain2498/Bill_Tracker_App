import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { calculateMonthlySummary, formatCurrency } from '../utils/calculations';
import { getCurrentMonthYear, formatDate } from '../utils/dateUtils';
import { MonthlySummary, SummaryCard } from '../components/SummaryCard';
import { AlertBanner } from '../components/AlertBanner';
import FloatingActionButton from '../components/FloatingActionButton';

/**
 * Home Page Component
 * Dashboard with monthly summary and quick stats
 */
const Home = () => {
  const navigate = useNavigate();
  const { bills, expenses, billStatus } = useApp();
  
  const summary = calculateMonthlySummary(expenses, bills);

  const [showAddMenu, setShowAddMenu] = React.useState(false);

  // Use real bill status from context
  const { overdue, dueToday, upcoming } = billStatus;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24">
      {/* Welcome Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Welcome Back! 👋
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Here's your financial overview
        </p>
      </div>

      {/* Monthly Summary Widget */}
      <MonthlySummary
        totalExpenses={summary.totalExpenses}
        totalBills={summary.totalBills}
        expensesCount={summary.expensesCount}
        billsCount={summary.billsCount}
      />

      {/* Alerts - Using real status from reminderService */}
      {overdue.length > 0 && (
        <AlertBanner
          type="danger"
          icon="⚠️"
          count={overdue.length}
          title={`Overdue Bill${overdue.length > 1 ? 's' : ''}`}
          message="Please review and pay immediately"
          action="View Bills"
          onActionClick={() => navigate('/bills')}
        />
      )}

      {dueToday.length > 0 && (
        <AlertBanner
          type="warning"
          icon="📅"
          count={dueToday.length}
          title={`Bill${dueToday.length > 1 ? 's' : ''} Due Today`}
          message="Don't forget to pay today!"
          action="View Bills"
          onActionClick={() => navigate('/bills')}
        />
      )}

      {upcoming.length > 0 && !overdue.length && !dueToday.length && (
        <AlertBanner
          type="info"
          icon="⏰"
          count={upcoming.length}
          title={`Upcoming Bill${upcoming.length > 1 ? 's' : ''}`}
          message={`Next due: ${formatDate(upcoming[0].dueDate)}`}
          action="View All"
          onActionClick={() => navigate('/bills')}
        />
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <SummaryCard
          title="Total Expenses"
          value={summary.totalExpenses}
          icon="💳"
          color="bg-blue-500"
          subtitle={`${summary.expensesCount} items`}
          onClick={() => navigate('/expenses')}
        />
        <SummaryCard
          title="Total Bills"
          value={summary.totalBills}
          icon="📋"
          color="bg-green-500"
          subtitle={`${summary.billsCount} items`}
          onClick={() => navigate('/bills')}
        />
        <SummaryCard
          title="Due Today"
          value={dueToday.length}
          icon="📅"
          color="bg-orange-500"
          subtitle="Pay today"
          onClick={() => navigate('/bills')}
        />
        <SummaryCard
          title="Upcoming"
          value={upcoming.length}
          icon="⏰"
          color="bg-yellow-500"
          subtitle="Next 7 days"
          onClick={() => navigate('/bills')}
        />
        <SummaryCard
          title="Overdue"
          value={overdue.length}
          icon="⚠️"
          color="bg-red-500"
          subtitle="Action needed"
          onClick={() => navigate('/bills')}
        />
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/add-bill')}
            className="bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-xl p-6 hover:shadow-lg active:scale-95 transition-all flex flex-col items-center"
          >
            <span className="text-4xl mb-2">📋</span>
            <span className="font-semibold">Add Bill</span>
          </button>
          <button
            onClick={() => navigate('/add-expense')}
            className="bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-xl p-6 hover:shadow-lg active:scale-95 transition-all flex flex-col items-center"
          >
            <span className="text-4xl mb-2">💳</span>
            <span className="font-semibold">Add Expense</span>
          </button>
        </div>
      </div>

      {/* Alert Banners */}
      {summary.overdueBills.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900 border-l-4 border-red-400 p-4 rounded-lg">
          <div className="flex items-center">
            <span className="text-2xl mr-3">⚠️</span>
            <div>
              <p className="font-semibold text-red-800 dark:text-red-200">
                {summary.overdueBills.length} Overdue Bill{summary.overdueBills.length > 1 ? 's' : ''}
              </p>
              <p className="text-sm text-red-700 dark:text-red-300">
                Please review and update immediately
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Category Breakdown */}
      {Object.keys(summary.expensesByCategory).length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Expenses by Category
          </h3>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
            {Object.entries(summary.expensesByCategory).map(([category, amount]) => (
              <div key={category} className="flex justify-between items-center py-2 border-b dark:border-gray-700 last:border-b-0">
                <span className="text-gray-700 dark:text-gray-300">{category}</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Breakdown */}
      {Object.keys(summary.expensesByCategory).length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Expenses by Category</h3>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 space-y-3">
            {Object.entries(summary.expensesByCategory)
              .sort(([, a], [, b]) => b - a)
              .map(([category, amount]) => {
                const percentage = ((amount / summary.totalExpenses) * 100).toFixed(0);
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {category}
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        {formatCurrency(amount)} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      {showAddMenu && (
        <div 
          className="fixed inset-0 bg-black/20 z-30"
          onClick={() => setShowAddMenu(false)}
        >
          <div className="fixed bottom-32 right-6 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-2 space-y-2 animate-slide-up">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate('/add-bill');
              }}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-2xl">📋</span>
              <span className="font-medium text-gray-800 dark:text-white whitespace-nowrap">Add Bill</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate('/add-expense');
              }}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-2xl">💳</span>
              <span className="font-medium text-gray-800 dark:text-white whitespace-nowrap">Add Expense</span>
            </button>
          </div>
        </div>
      )}

      <FloatingActionButton
        icon="➕"
        onClick={() => setShowAddMenu(!showAddMenu)}
        position="bottom-right"
      />
    </div>
  );
};

export default Home;