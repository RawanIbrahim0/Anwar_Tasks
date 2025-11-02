import { useState,useEffect } from "react";

const Family_budget = () => {
  const [budget, setBudget] = useState(null);

  const [income, setIncome] = useState([]);
  const [oneincome, setoneIncome] = useState(null);

  const [expense, setExpense] = useState([]);
  const [oneexpense, setoneexpense] = useState(null);

  const handleChangeIncome = (e) => {
    setoneIncome(e.target.value);
  };

  const handleChangeExpense = (e) => {
    setoneexpense(e.target.value);
  };

  useEffect(() => {
    let incomes = income.reduce((sum, e) => sum + Number(e), 0);
    let expenses = expense.reduce((sum, e) => sum + Number(e), 0);
    let budget = incomes - expenses;
     setBudget(budget);
  }, [income, expense]);

  const OnClickIncome = () => {
    if (oneincome <= 0) {
      return;
    } else {
      const newIncome = oneincome;
      setIncome([...income, newIncome]);
    }
    setoneIncome(null);
  };

  const OnClickExpense = () => {
    if (oneexpense <= 0) {
      return;
    } else {
      const newexp = oneexpense;
      setExpense([...expense, newexp]);
    }
    setoneexpense(null);
  };

  return (
    <div>
     <h1 className="mb-20 font-black text-yellow-300 pt-30"> Family Budget </h1>
      <div className="flex flex-row justify-center items-center gap-3">
        <input
          onChange={handleChangeIncome}
          value={oneincome || ""}
          className="p-2 border-2 border-blue-700 focus:border-2
          focus:border-amber-400"
          type="number"
          placeholder="Enter Income"
        ></input>
        <input
          onChange={handleChangeExpense}
          value={oneexpense || ""}
          className="p-2 border-2 border-red-700"
          type="number"
          placeholder="Enter Expense"
        ></input>

        <button className="bg-green-500 " onClick={OnClickIncome}>
          AddIncome
        </button>
        <button className="bg-red-500 " onClick={OnClickExpense}>
          AddExpense
        </button>
        
      </div>
      <div className=" flex flex-row justify-center items-start gap-100 mt-10">
        <div>
          <p className="text-green-400 mb-4 font-black"> The Incomes :</p>
          {income.map((e, index) => (
            <p key={index}>{e}</p>
          ))}
        </div>
        <div>
          <p className="text-red-400 mb-4 font-black"> The Expenses:</p>
          {expense.map((n, index) => (
            <p key={index}>{n}</p>
          ))}
        </div>
        <div className=" p-4 rounded-2xl">
          <h2 className="text-blue-300 text-3xl font-bold">The Budget :</h2>
          <p className="text-blue-500 text-3xl bg-amber-50 rounded-xl p-1 mt-4">
            {budget}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Family_budget;
