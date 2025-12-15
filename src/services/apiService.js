/**
 * API Service - Centralized REST API communication
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

/**
 * Generic API request handler with error handling
 */
const apiRequest = async (url, options = {}) => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);

    // Handle non-OK responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw {
        status: response.status,
        message: errorData.message || response.statusText,
        validationErrors: errorData.validationErrors || {},
      };
    }

    // Handle no content responses (204)
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    // Network or fetch errors
    if (!error.status) {
      throw {
        status: 0,
        message: 'Network error. Please check your connection.',
        validationErrors: {},
      };
    }
    throw error;
  }
};

// ===========================
// BILLS API
// ===========================

export const billsAPI = {
  /**
   * Get all bills
   */
  getAll: async () => {
    return await apiRequest('/bills');
  },

  /**
   * Get bill by ID
   */
  getById: async (id) => {
    return await apiRequest(`/bills/${id}`);
  },

  /**
   * Create new bill
   */
  create: async (billData) => {
    return await apiRequest('/bills', {
      method: 'POST',
      body: JSON.stringify(billData),
    });
  },

  /**
   * Update existing bill
   */
  update: async (id, billData) => {
    return await apiRequest(`/bills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(billData),
    });
  },

  /**
   * Delete bill
   */
  delete: async (id) => {
    return await apiRequest(`/bills/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Get bills by category
   */
  getByCategory: async (category) => {
    return await apiRequest(`/bills/category/${category}`);
  },

  /**
   * Get overdue bills
   */
  getOverdue: async () => {
    return await apiRequest('/bills/overdue');
  },

  /**
   * Get upcoming bills
   */
  getUpcoming: async (days = 7) => {
    return await apiRequest(`/bills/upcoming?days=${days}`);
  },

  /**
   * Get bills by date range
   */
  getByDateRange: async (startDate, endDate) => {
    return await apiRequest(
      `/bills/date-range?startDate=${startDate}&endDate=${endDate}`
    );
  },
};

// ===========================
// EXPENSES API
// ===========================

export const expensesAPI = {
  /**
   * Get all expenses
   */
  getAll: async () => {
    return await apiRequest('/expenses');
  },

  /**
   * Get expense by ID
   */
  getById: async (id) => {
    return await apiRequest(`/expenses/${id}`);
  },

  /**
   * Create new expense
   */
  create: async (expenseData) => {
    return await apiRequest('/expenses', {
      method: 'POST',
      body: JSON.stringify(expenseData),
    });
  },

  /**
   * Update existing expense
   */
  update: async (id, expenseData) => {
    return await apiRequest(`/expenses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expenseData),
    });
  },

  /**
   * Delete expense
   */
  delete: async (id) => {
    return await apiRequest(`/expenses/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Get expenses by category
   */
  getByCategory: async (category) => {
    return await apiRequest(`/expenses/category/${category}`);
  },

  /**
   * Get expenses by date range
   */
  getByDateRange: async (startDate, endDate) => {
    return await apiRequest(
      `/expenses/date-range?startDate=${startDate}&endDate=${endDate}`
    );
  },
};

// ===========================
// CATEGORIES API
// ===========================

export const categoriesAPI = {
  /**
   * Get all categories
   */
  getAll: async () => {
    return await apiRequest('/categories');
  },

  /**
   * Get categories by type (BILL or EXPENSE)
   */
  getByType: async (type) => {
    return await apiRequest(`/categories/type/${type}`);
  },

  /**
   * Get category by ID
   */
  getById: async (id) => {
    return await apiRequest(`/categories/${id}`);
  },
};

// Export default API object
const api = {
  bills: billsAPI,
  expenses: expensesAPI,
  categories: categoriesAPI,
};

export default api;
