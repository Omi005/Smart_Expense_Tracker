import React, { useState } from 'react';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTransactions =
    selectedCategory === 'All'
      ? transactions
      : transactions.filter((t) => t.category === selectedCategory);

  return (
    <div className="list-container">
      <div className="list-header">
        <h3>Transaction History</h3>
        <select
          className="filter-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills & Rent</option>
          <option value="Shopping">Shopping</option>
          <option value="Study">Study & Books</option>
          <option value="Salary">Salary / Allowance</option>
          <option value="General">General</option>
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="empty-msg">No transactions found.</p>
      ) : (
        <ul className="list">
          {filteredTransactions.map((transaction) => {
            const sign = transaction.amount < 0 ? '-' : '+';
            const date = new Date(transaction.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            });

            return (
              <li
                key={transaction._id}
                className={transaction.amount < 0 ? 'minus-item' : 'plus-item'}
              >
                <div className="item-info">
                  <span className="item-text">{transaction.text}</span>
                  <span className="item-meta">
                    {transaction.category} • {date}
                  </span>
                </div>

                <div className="item-right">
                  <span className="item-amount">
                    {sign}₹{Math.abs(transaction.amount).toFixed(2)}
                  </span>
                  <button
                    onClick={() => onDeleteTransaction(transaction._id)}
                    className="delete-btn"
                    title="Delete Transaction"
                  >
                    ✕
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
