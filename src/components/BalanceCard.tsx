import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function BalanceCard() {
  const transactions = useSelector(
    (state: RootState) => state.transaction.transactions
  );

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-4 mb-5">
      <div className="bg-green-500 p-4 rounded">
        Income: ₹{income}
      </div>

      <div className="bg-blue-500 p-4 rounded">
        Expense: ₹{expense}
      </div>

      <div className="bg-red-500 p-4 rounded">
        Balance: ₹{balance}
      </div>
    </div>
  );
}