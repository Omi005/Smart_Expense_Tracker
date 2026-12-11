const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      trim: true,
      required: [true, 'Please add a description (e.g., Groceries, Salary)']
    },
    amount: {
      type: Number,
      required: [true, 'Please add a positive or negative number']
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      default: 'General'
    }
  },
  {
    timestamps: true // Automatically adds createdAt and updatedAt dates
  }
);

module.exports = mongoose.model('Transaction', TransactionSchema);
