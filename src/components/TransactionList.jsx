import React from "react";

const TransactionList = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return <div>NO transactions found</div>;
  }
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm space-y-4  h-[380px] overflow-y-auto " >
      <div>
        {transactions.map((t) => {
          const isExpense = t.type === "expense";
          return (
            <div key={t.id} 
            className="flex justify-between items-center border rounded-lg p-4 mb-3 bg-white"
            >
              <div>
                <p className="font-semibold">{t.text} </p>
                <p className="text-sm text-grey-500">
                  <span>{t.category}.{t.date}</span>
                  {/* <span>{t.date}</span> */}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className={`font-bold ${isExpense ? "text-red-500" : "text-green-500"}`}>
                  {isExpense ? "-" : "+"}
                  ₹{t.amount}
                </p>
                <button onClick={() => onDelete(t.id)}>🗑</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TransactionList;