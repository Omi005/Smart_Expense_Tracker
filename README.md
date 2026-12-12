# Smart Expense & Budget Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) web application for tracking personal income, expenses, and overall balance in real time.

## 🌐 Live Demo

* **Frontend (Vercel):** [Add your Vercel link here](https://vercel.app)
* **Backend API (Render):** [Add your Render link here](https://onrender.com)

## 📸 Screenshots

> **Note:** 

Dashboard

 ![Dashboard Screenshot](./frontend/Screenshots/Dashboard.png) 

Database 
 
 ![Database Screenshot](./frontend/Screenshots/Database.png) 

## 🚀 Features

* **Real-Time Balance Tracking:** Automatically calculates total balance, income, and expenses from your transaction history.
* **Add & Categorize Transactions:** Record new income or expenses with custom descriptions and categories (e.g., Groceries, Salary, General).
* **Transaction History:** View all past transactions sorted chronologically (newest first) with timestamps.
* **Instant Deletion:** Remove unwanted or mistaken entries with immediate UI and database updates.
* **RESTful API Backend:** Clean Express and Mongoose architecture with validation and error handling.

## 🛠️ Tech Stack

* **Frontend:** React 19, Vite, Axios, CSS3
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose

## 📁 Project Structure

```text
Smart_Expense_Tracker/
├── backend/
│   ├── models/
│   │   └── Transaction.js       # Mongoose schema for transactions
│   ├── routes/
│   │   └── transactions.js      # Express API routes (GET, POST, DELETE)
│   ├── package.json
│   └── server.js                # Entry point & MongoDB connection
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BalanceCard.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   └── TransactionList.jsx
│   │   ├── App.css
│   │   ├── App.jsx              # Main application component & API calls
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── screenshots/                 # App screenshots for README
│   ├── dashboard.png
│   └── add-transaction.png
└── README.md
```

## ⚙️ Prerequisites

Before running this project locally, make sure you have the following installed:
* [Node.js](https://nodejs.org) (v18+ recommended)
* [MongoDB](https://mongodb.com) (Local installation or a free [MongoDB Atlas](https://mongodb.com) cluster)

## 🔧 Local Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Omi005/Smart_Expense_Tracker.git
cd Smart_Expense_Tracker
```

### 2. Backend Setup
Navigate to the backend folder and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory and add your MongoDB connection string and port:
```env
PORT=5001
MONGO_URI=your_mongodb_connection_string_here
```

Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Or standard start
npm start
```
The server will run on `http://localhost:5001`.

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend folder, and install dependencies:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```
Open your browser and visit the local URL shown in the terminal (typically `http://localhost:5173`).

## ☁️ Deployment Guide

### Backend (Render)
1. Push your code to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) connected to your repository.
3. Set the **Root Directory** to `backend`.
4. Set the **Build Command** to `npm install` and **Start Command** to `node server.js`.
5. Add your `MONGO_URI` under **Environment Variables** and deploy.

### Frontend (Vercel)
1. Update `API_URL` in `frontend/src/App.jsx` (or use a `VITE_API_URL` environment variable) to point to your live Render backend URL instead of `http://localhost:5001`.
2. Import your GitHub repository into [Vercel](https://vercel.com).
3. Set the **Root Directory** to `frontend` and framework preset to **Vite**.
4. Click **Deploy**.

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/transactions` | Fetch all transactions (sorted newest first) |
| `POST` | `/api/transactions` | Create a new transaction |
| `DELETE` | `/api/transactions/:id` | Delete a specific transaction by ID |

### Sample `POST` Request Body
```json
{
  "text": "Weekly Groceries",
  "amount": -85.50,
  "category": "Food"
}
```
*(Note: Use positive numbers for income and negative numbers for expenses.)*

## 🔮 Future Enhancements

* User authentication (JWT) for private, multi-user accounts
* Interactive charts for category-wise spending breakdowns
* Monthly budget limits and overspending alerts
* Search, filter, and date-range sorting for transactions
* Export transaction history to CSV/PDF

## 📄 License

This project is licensed under the **MIT License** — feel free to use and modify it for your own learning or projects.

## 👤 Author

**Omkar Khedekar**
* GitHub: [@Omi005](https://github.com/Omi005)
