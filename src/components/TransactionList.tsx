import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { deleteTransaction } from "../redux/transactionSlice";

export default function TransactionList() {
  const dispatch = useDispatch();

  const transactions = useSelector(
    (state: RootState) => state.transaction.transactions
  );

  return (
    <div className="mt-2">
      {transactions.map((item) => (
        <div
          key={item.id}
          className="border p-3 rounded mb-3 flex justify-between"
        >
          <div>
            <h3>{item.title}</h3>
            <p>₹{item.amount}</p>
            <p>{item.type}</p>
          </div>

          <button
            onClick={() =>
              dispatch(deleteTransaction(item.id))
            }
            className="bg-red-500 text-white px-3 rounded"
          >
            Delete
          </button>
 
          
        </div>
      ))}
    </div>
  );
}