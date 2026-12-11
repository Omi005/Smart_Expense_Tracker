import React, { useState } from 'react';

const TransactionForm = ({ onAddTransaction }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter a valid description and positive amount.');
      return;
    }

    // Convert to negative number if Expense, positive if Income
    const finalAmount =
      type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount));

    onAddTransaction({
      text,
      amount: finalAmount,
      category
    });

    // Reset form fields
    setText('');
    setAmount('');
  };

  return (
    <div className="form-container">
      <h3>Add New Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label>Description</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g., Lunch, Metro Pass, Stipend..."
          />
        </div>

        <div className="form-row">
          <div className="form-control">
            <label>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="expense">Expense (-)</option>
              <option value="income">Income (+)</option>
            </select>
          </div>

          <div className="form-control">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Bills">Bills & Rent</option>
              <option value="Shopping">Shopping</option>
              <option value="Study">Study & Books</option>
              <option value="Salary">Salary / Allowance</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>

        <div className="form-control">
          <label>Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount (e.g., 250)"
          />
        </div>

        <button className="btn" type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
