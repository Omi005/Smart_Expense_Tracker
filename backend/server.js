const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

// Load environment variables from .env
dotenv.config();

const app = express();

// Middleware
app.use(cors()); // Allows React frontend to talk to this backend
app.use(express.json()); // Allows server to accept JSON data

// Routes
const transactions = require('./routes/transactions');
app.use('/api/transactions', transactions);

// Test route
app.get('/', (req, res) => {
  res.send('Smart Expense Tracker API is running...');
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB Connection Failed:', err.message);
    process.exit(1);
  });
