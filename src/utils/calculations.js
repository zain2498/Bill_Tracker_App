/**
 * Calculation utilities for expenses and bills
 */

/**
 * Calculate total amount from array of items
 * @param {Array} items - Array of items with amount property
 * @returns {number} Total amount
 */
export const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
};

/**
 * Filter items by current month
 * @param {Array} items - Array of items with date property
 * @param {string} dateKey - Key name for date property
 * @returns {Array} Filtered items
 */
export const filterByCurrentMonth = (items, dateKey = 'date') => {
  const now = new Date();
  return items.filter(item => {
    const itemDate = new Date(item[dateKey]);
    return (
      itemDate.getMonth() === now.getMonth() &&
      itemDate.getFullYear() === now.getFullYear()
    );
  });
};

/**
 * Group items by category
 * @param {Array} items - Array of items with category property
 * @returns {Object} Object with categories as keys
 */
export const groupByCategory = (items) => {
  return items.reduce((acc, item) => {
    const category = item.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {});
};

/**
 * Calculate category totals
 * @param {Array} items - Array of items
 * @returns {Object} Object with category totals
 */
export const calculateCategoryTotals = (items) => {
  const grouped = groupByCategory(items);
  const totals = {};
  
  Object.keys(grouped).forEach(category => {
    totals[category] = calculateTotal(grouped[category]);
  });
  
  return totals;
};

/**
 * Get upcoming bills (due in next N days)
 * @param {Array} bills - Array of bills
 * @param {number} days - Number of days to look ahead
 * @returns {Array} Filtered bills
 */
export const getUpcomingBills = (bills, days = 7) => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  
  const futureDate = new Date(now);
  futureDate.setDate(now.getDate() + days);
  
  return bills.filter(bill => {
    const dueDate = new Date(bill.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate >= now && dueDate <= futureDate;
  });
};

/**
 * Get overdue bills
 * @param {Array} bills - Array of bills
 * @returns {Array} Overdue bills
 */
export const getOverdueBills = (bills) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return bills.filter(bill => {
    const dueDate = new Date(bill.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });
};

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

/**
 * Calculate monthly summary
 * @param {Array} expenses - Expenses array
 * @param {Array} bills - Bills array
 * @returns {Object} Summary object
 */
export const calculateMonthlySummary = (expenses, bills) => {
  const currentMonthExpenses = filterByCurrentMonth(expenses);
  const currentMonthBills = filterByCurrentMonth(bills, 'dueDate');
  
  const totalExpenses = calculateTotal(currentMonthExpenses);
  const totalBills = calculateTotal(currentMonthBills);
  const expensesByCategory = calculateCategoryTotals(currentMonthExpenses);
  
  return {
    totalExpenses,
    totalBills,
    grandTotal: totalExpenses + totalBills,
    expensesCount: currentMonthExpenses.length,
    billsCount: currentMonthBills.length,
    expensesByCategory,
    upcomingBills: getUpcomingBills(bills, 7),
    overdueBills: getOverdueBills(bills),
  };
};
