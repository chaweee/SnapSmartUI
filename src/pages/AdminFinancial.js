import React, { useState, useMemo, useCallback } from 'react';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import SearchInput from '../components/SearchInput';
import Pagination from '../components/Pagination';
import useLocalStorage from '../hooks/useLocalStorage';
import { PAYMENT_METHODS, formatCurrency } from '../constants';
import './AdminFinancial.css';

const ITEMS_PER_PAGE = 10;

// Transaction types
const TRANSACTION_TYPES = ['Income', 'Expense'];

// Category options
const INCOME_CATEGORIES = [
  'Photography Service',
  'Videography Service',
  'Photo Editing',
  'Equipment Rental',
  'Print Sales',
  'Other Income'
];

const EXPENSE_CATEGORIES = [
  'Equipment Purchase',
  'Software License',
  'Marketing',
  'Transportation',
  'Utilities',
  'Rent',
  'Salaries',
  'Supplies',
  'Other Expense'
];

// Initial mock transactions
const INITIAL_TRANSACTIONS = [
  { id: 1, type: 'Income', category: 'Photography Service', description: 'Wedding Photography - Juan dela Cruz', amount: 30000, date: '2024-06-15', status: 'Completed', paymentMethod: 'Card' },
  { id: 2, type: 'Expense', category: 'Equipment Purchase', description: 'New Camera Lens - Canon RF 85mm', amount: 12000, date: '2024-06-14', status: 'Completed', paymentMethod: 'Card' },
  { id: 3, type: 'Income', category: 'Photography Service', description: 'Corporate Event - Ana Garcia', amount: 8500, date: '2024-06-10', status: 'Completed', paymentMethod: 'Cash' },
  { id: 4, type: 'Expense', category: 'Software License', description: 'Adobe Creative Cloud Annual', amount: 6000, date: '2024-06-08', status: 'Completed', paymentMethod: 'Card' },
  { id: 5, type: 'Income', category: 'Photography Service', description: 'Birthday Party - Maria Santos', amount: 3500, date: '2024-06-12', status: 'Pending', paymentMethod: 'GCash' },
  { id: 6, type: 'Expense', category: 'Transportation', description: 'Fuel - Client Site Visit', amount: 800, date: '2024-06-11', status: 'Completed', paymentMethod: 'Cash' },
  { id: 7, type: 'Income', category: 'Videography Service', description: 'Graduation Video - Roberto Santos', amount: 15000, date: '2024-06-08', status: 'Completed', paymentMethod: 'Card' },
  { id: 8, type: 'Expense', category: 'Marketing', description: 'Facebook Ads - June Campaign', amount: 2500, date: '2024-06-05', status: 'Completed', paymentMethod: 'Card' },
];

const emptyFormData = {
  type: 'Income',
  category: '',
  description: '',
  amount: '',
  date: '',
  paymentMethod: 'Cash',
  notes: '',
};

const AdminFinancial = () => {
  const { addToast } = useToast();
  
  const [transactions, setTransactions] = useLocalStorage('snapsmart_transactions', INITIAL_TRANSACTIONS);
  const [filterType, setFilterType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState(emptyFormData);
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesType = filterType === 'All' || t.type === filterType;
      const matchesSearch = searchTerm === '' || 
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [transactions, filterType, searchTerm]);

  // Paginated transactions
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTransactions, currentPage]);

  const totalPages = useMemo(() => Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE), [filteredTransactions.length]);

  // Financial calculations
  const financials = useMemo(() => {
    const completedTransactions = transactions.filter(t => t.status === 'Completed');
    const totalIncome = completedTransactions
      .filter(t => t.type === 'Income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = completedTransactions
      .filter(t => t.type === 'Expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const netProfit = totalIncome - totalExpenses;
    const profitMargin = totalIncome > 0 ? ((netProfit / totalIncome) * 100).toFixed(1) : 0;

    return { totalIncome, totalExpenses, netProfit, profitMargin };
  }, [transactions]);

  // Monthly data for chart
  const monthlyData = useMemo(() => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June'];
    return months.map((month, idx) => ({
      month,
      income: 30000 + idx * 5000 + Math.random() * 10000,
      expense: 10000 + idx * 2000 + Math.random() * 5000,
    }));
  }, []);

  // Handlers
  const handleFormChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    
    if (!formData.category || !formData.description || !formData.amount || !formData.date) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    const newTransaction = {
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
      type: formData.type,
      category: formData.category,
      description: formData.description,
      amount: parseInt(formData.amount),
      date: formData.date,
      status: 'Completed',
      paymentMethod: formData.paymentMethod,
    };

    setTransactions(prev => [newTransaction, ...prev]);
    addToast(`${formData.type} added successfully!`, 'success');
    setShowAddModal(false);
    setFormData(emptyFormData);
  }, [formData, transactions, setTransactions, addToast]);

  const handleDelete = useCallback((transaction) => {
    setTransactionToDelete(transaction);
    setShowDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (transactionToDelete) {
      setTransactions(prev => prev.filter(t => t.id !== transactionToDelete.id));
      addToast('Transaction deleted successfully', 'success');
      setTransactionToDelete(null);
    }
  }, [transactionToDelete, setTransactions, addToast]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const getPaymentMethodIcon = useCallback((method) => {
    const config = PAYMENT_METHODS.find(m => m.id === method?.toLowerCase());
    return config?.icon || '💳';
  }, []);

  const getMaxValues = useMemo(() => {
    const maxIncome = Math.max(...monthlyData.map(m => m.income));
    const maxExpense = Math.max(...monthlyData.map(m => m.expense));
    return { maxIncome, maxExpense };
  }, [monthlyData]);

  return (
    <div className="admin-financial">
      <div className="page-header">
        <div>
          <h1>Financial Records</h1>
          <p>Track income, expenses, and financial performance</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          + Add Transaction
        </button>
      </div>

      {/* Financial Overview Cards */}
      <div className="financial-overview">
        <div className="financial-card income">
          <span className="icon">💰</span>
          <div className="content">
            <span className="label">Total Income</span>
            <span className="value">{formatCurrency(financials.totalIncome)}</span>
          </div>
        </div>

        <div className="financial-card expense">
          <span className="icon">💳</span>
          <div className="content">
            <span className="label">Total Expenses</span>
            <span className="value">{formatCurrency(financials.totalExpenses)}</span>
          </div>
        </div>

        <div className="financial-card profit">
          <span className="icon">📈</span>
          <div className="content">
            <span className="label">Net Profit</span>
            <span className={`value ${financials.netProfit >= 0 ? 'positive' : 'negative'}`}>
              {formatCurrency(financials.netProfit)}
            </span>
          </div>
        </div>

        <div className="financial-card ratio">
          <span className="icon">📊</span>
          <div className="content">
            <span className="label">Profit Margin</span>
            <span className={`value ${financials.profitMargin >= 50 ? 'positive' : financials.profitMargin >= 20 ? 'warning' : 'negative'}`}>
              {financials.profitMargin}%
            </span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-section">
        <div className="search-wrapper">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search transactions..."
          />
        </div>
        
        <div className="filter-buttons">
          {['All', 'Income', 'Expense'].map(type => (
            <button
              key={type}
              className={`filter-btn ${filterType === type ? 'active' : ''}`}
              onClick={() => { setFilterType(type); setCurrentPage(1); }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="transactions-card">
        <div className="table-header">
          <span className="results-count">
            Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions
          </span>
        </div>
        <table className="transactions-table">
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">Category</th>
              <th scope="col">Description</th>
              <th scope="col">Amount</th>
              <th scope="col">Date</th>
              <th scope="col">Payment</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.map(transaction => (
              <tr key={transaction.id} className={`type-${transaction.type.toLowerCase()}`}>
                <td>
                  <span className={`type-badge ${transaction.type.toLowerCase()}`}>
                    {transaction.type === 'Income' ? '↑' : '↓'} {transaction.type}
                  </span>
                </td>
                <td className="category">{transaction.category}</td>
                <td className="description">{transaction.description}</td>
                <td className={`amount ${transaction.type.toLowerCase()}`}>
                  {transaction.type === 'Income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </td>
                <td className="date">{transaction.date}</td>
                <td className="payment-method">
                  <span>{getPaymentMethodIcon(transaction.paymentMethod)} {transaction.paymentMethod}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn-action" 
                      aria-label={`Edit ${transaction.type.toLowerCase()}`}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-action btn-delete" 
                      onClick={() => handleDelete(transaction)}
                      aria-label={`Delete ${transaction.type.toLowerCase()}`}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paginatedTransactions.length === 0 && (
              <tr>
                <td colSpan="7" className="no-results">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={filteredTransactions.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}

      {/* Monthly Summary Chart */}
      <div className="monthly-summary">
        <h2>Monthly Summary (Last 6 Months)</h2>
        <div className="summary-bars">
          {monthlyData.map((data, idx) => (
            <div key={idx} className="month-bar">
              <div className="bar-container">
                <div 
                  className="bar-income" 
                  style={{ height: `${(data.income / getMaxValues.maxIncome) * 100}%` }}
                  title={`Income: ${formatCurrency(data.income)}`}
                ></div>
                <div 
                  className="bar-expense" 
                  style={{ height: `${(data.expense / getMaxValues.maxExpense) * 100}%` }}
                  title={`Expense: ${formatCurrency(data.expense)}`}
                ></div>
              </div>
              <span className="month-label">{data.month.substring(0, 3)}</span>
            </div>
          ))}
        </div>
        <div className="legend">
          <span><span className="legend-income"></span> Income</span>
          <span><span className="legend-expense"></span> Expense</span>
        </div>
      </div>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => { setShowAddModal(false); setFormData(emptyFormData); }}
        title="Add Transaction"
        size="medium"
        footer={
          <>
            <button className="btn-cancel" onClick={() => { setShowAddModal(false); setFormData(emptyFormData); }}>
              Cancel
            </button>
            <button className="btn-submit" onClick={handleSubmit}>
              Add Transaction
            </button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="transaction-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="type">Type *</label>
              <select 
                id="type"
                name="type"
                value={formData.type}
                onChange={handleFormChange}
              >
                {TRANSACTION_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select 
                id="category"
                name="category"
                value={formData.category}
                onChange={handleFormChange}
                required
              >
                <option value="">Select category</option>
                {(formData.type === 'Income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <input 
              type="text" 
              id="description"
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              placeholder="Enter description"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Amount (₱) *</label>
              <input 
                type="number" 
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleFormChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="date">Date *</label>
              <input 
                type="date" 
                id="date"
                name="date"
                value={formData.date}
                onChange={handleFormChange}
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="paymentMethod">Payment Method</label>
            <select 
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleFormChange}
            >
              {PAYMENT_METHODS.map(method => (
                <option key={method.id} value={method.label}>{method.icon} {method.label}</option>
              ))}
            </select>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Transaction"
        message={`Are you sure you want to delete this ${transactionToDelete?.type.toLowerCase()} transaction? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default AdminFinancial;