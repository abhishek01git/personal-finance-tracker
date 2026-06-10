import TransactionForm from "./components/TransactionForm";
import TransactionList from  "./components/TransactionList"
import BalanceCard from  './components/BalanceCard'

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#1e293b,_#020617)] text-white">
      <h1 className="text-3xl font-bold mb-3">
        Personal Finance Tracker
      </h1>

       <BalanceCard />
      <TransactionForm />

      <TransactionList />
    </div>
  );
}

export default App;