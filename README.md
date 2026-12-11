# Smart Expense & Budget Tracker (MERN Stack)

A full-stack personal finance web application built to track daily income, expenses, and net balance in real time with category-based filtering.

## Tech Stack
* **Frontend:** React.js (Vite), JavaScript (ES6+), HTML5, CSS3, Axios
* **Backend:** Node.js, Express.js, REST APIs
* **Database:** MongoDB Atlas, Mongoose
* **Version Control:** Git, GitHub

## Key Features
* **Real-Time Balance Calculation:** Automatically computes total balance, total income, and total expenses.
* **Full CRUD Operations:** Add new income/expense entries and delete existing records persisted in MongoDB.
* **Category Filtering:** Filter transaction history across categories (Food, Travel, Bills, Shopping, Study, Salary).
* **Responsive UI:** Clean card-based interface styled with modern CSS3.

## How to Run Locally
1. **Clone the repository:**
   `git clone https://github.com<your-username>/smart-expense-tracker.git`
2. **Start the Backend:**
   * `cd backend && npm install`
   * Create a `.env` file with `PORT=5001` and `MONGO_URI=your_mongodb_connection_string`
   * `npm run dev`
3. **Start the Frontend:**
   * `cd frontend && npm install`
   * `npm run dev`
