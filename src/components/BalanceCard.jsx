import React from "react";

const BalanceCard = ({ income, expense, balance }) => {
  return (
    <>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-wrap -m-4">
            <div className="p-4 lg:w-1/3">
              <div className="h-full bg-gray-100 bg-opacity-75 px-8 pt-16 pb-24 rounded-lg overflow-hidden text-center relative">
                <h3>NET BALANCE</h3>
                <p className="text-green-500">₹{balance}</p>
                
              </div>
            </div>
            <div className="p-4 lg:w-1/3">
              <div className="h-full bg-green-50 bg-opacity-75 px-8 pt-16 pb-24 rounded-lg overflow-hidden text-center relative">
                <h3 className="text-bold text-green-500"> TOTAL INCOME </h3>
                <p className="text-green-500"> ₹{income}</p>
                
                
              </div>
            </div>
            <div className="p-4 lg:w-1/3">
              <div className="h-full bg-red-50 bg-opacity-75 px-8 pt-16 pb-24 rounded-lg overflow-hidden text-center relative">
                <h3 className="text-red-500">TOTAL EXPENSES</h3>
                <p className="text-red-500">₹{expense}</p>
              </div>  
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BalanceCard;
