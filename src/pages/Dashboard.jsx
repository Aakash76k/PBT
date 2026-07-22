import React, { useEffect, useState } from "react";
import BalanceCard from "../components/BalanceCard";
import TransactionForm from "../components/TransactionForm";
import CategoryFilter from "../components/CategoryFilter";
import TransactionList from "../components/TransactionList";

const Dashboard = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTx) => setTransactions([newTx, ...transactions]);
  const deleteTransaction = (id) =>
    setTransactions(transactions.filter((t) => t.id !== id));

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, c) => acc + Number(c.amount), 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, c) => acc + Number(c.amount), 0);

  const balance = income - expense;

  const filteredTransactions = transactions.filter((t) =>
    filterCategory === "All" ? true : t.category === filterCategory,
  );

  const clearAllData = () => {
    localStorage.removeItem("transactions");
    setTransactions([]);
  };

  return (
    <div className="bg-indigo-100 border-grey-100">
      {/* header */}
      <div className="w-full h-30 bg-indigo-600 ">
        <div>
          <h1 className="text-center font-bold text-2xl  text-white ">
            {" "}
            Personal Budget Tracker
          </h1>
        </div>
        <div>
          <h1 className="text-center  text-white md: gap-6 mt-12">
            {" "}
            Manage your daliy income and expenses easily
          </h1>
        </div>
      </div>

      <button
        onClick={clearAllData}
        className="bg-emerald-500 text-white border-emerald-500 shadow-sm ml-348 "
      >
        Clear All Records
      </button>
      <BalanceCard  income={income} expense={expense} balance={balance} />
      <div className="flex gap-6 px-6 mt-6 items-start">
        <div className="w-1/3">
          <TransactionForm onAdd={addTransaction} />
        </div>
        <div className="w-2/3">
          <CategoryFilter
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
          />
          <TransactionList
            transactions={filteredTransactions}
            onDelete={deleteTransaction}
          />
        </div>

      </div>
      <footer>
        <div className="h-10 mt-10 border-grey-200">
          <h4 className="text-center font-bold">Aakash-copywrite@2026</h4>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
