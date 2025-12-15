import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import LoadingSpinner from './components/LoadingSpinner';
import UpdateNotification from './components/UpdateNotification';
import Home from './pages/Home';
import AddBill from './pages/AddBill';
import BillsList from './pages/BillsList';
import AddExpense from './pages/AddExpense';
import ExpensesList from './pages/ExpensesList';
import Settings from './pages/Settings';
import './App.css';

/**
 * Main App Component
 * Sets up routing and global layout
 */
function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
          <UpdateNotification />
          <Header />
          
          <main className="min-h-screen">
            <React.Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-bill" element={<AddBill />} />
                <Route path="/bills" element={<BillsList />} />
                <Route path="/add-expense" element={<AddExpense />} />
                <Route path="/expenses" element={<ExpensesList />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </React.Suspense>
          </main>

          <BottomNav />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
