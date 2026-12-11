import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BalanceCard from './components/BalanceCard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import './App.css';

const API_URL = 'http://localhost:5001/api/transactions';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all transactions from MongoDB when app loads
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(API_URL);
      setTransactions(res.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to connect to backend server. Make sure port 5001 is running.');
      setLoading(false);
    }
  };

  // Add a new transaction
  const addTransaction = async (newTransaction) => {
    try {
      const res = await axios.post(API_URL, newTransaction);
      setTransactions([res.data.data, ...transactions]);
      setError('');
    } catch (err) {
      setError('Error adding transaction.');
    }
  };

  // Delete a transaction
  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTransactions(transactions.filter((t) => t._id !== id));
      setError('');
    } catch (err) {
      setError('Error deleting transaction.');
    }
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h2>Smart Expense & Budget Tracker</h2>
        <p>Full-Stack MERN Application</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="container">
        <BalanceCard transactions={transactions} />
        <TransactionForm onAddTransaction={addTransaction} />

        {loading ? (
          <p className="loading-msg">Loading transactions...</p>
        ) : (
          <TransactionList
            transactions={transactions}
            onDeleteTransaction={deleteTransaction}
          />
        )}
      </div>
    </div>
  );
}

export default App;
