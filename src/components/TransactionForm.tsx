import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTransaction } from "../redux/transactionSlice";

export default function TransactionForm() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("income");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !amount) return;

    dispatch(
      addTransaction({
        id: Date.now(),
        title,
        amount: Number(amount),
        type,
      })
    );

    setTitle("");
    setAmount("");
    setType("income");
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="space-y-5 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl"
>
  <h2 className="text-2xl font-bold text-white text-center">
    Add Transaction
  </h2>

  <input
    type="text"
    placeholder="Enter Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="w-full bg-slate-800/50 text-white border border-slate-700 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="number"
    placeholder="Enter Amount"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    className="w-full bg-slate-800/50 text-white border border-slate-700 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
  />

  <div className="flex gap-3">
    <button
      type="button"
      onClick={() => setType("income")}
      className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
        type === "income"
          ? "bg-green-500 text-white shadow-lg shadow-green-500/30"
          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
      }`}
    >
      Income
    </button>

    <button
      type="button"
      onClick={() => setType("expense")}
      className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${
        type === "expense"
          ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
      }`}
    >
      Expense
    </button>
  </div>

  <button
    type="submit"
    className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-500/30"
  >
    Add Transaction
  </button>
</form>
  );
}