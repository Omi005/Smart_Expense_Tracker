import React from 'react';

const BalanceCard = ({ transactions }) => {
  const amounts = transactions.map((transaction) => transaction.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  return (
    <div className="summary-container">
      <div className="balance-box">
        <h4>Total Balance</h4>
        <h1 className={total >= 0 ? 'plus' : 'minus'}>₹{total}</h1>
      </div>

      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="money plus">+₹{income}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="money minus">-₹{expense}</p>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
