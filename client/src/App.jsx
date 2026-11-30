import { useEffect, useState } from "react";
import { getExpenses } from "./api";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const { data } = await getExpenses();
        setExpenses(data);
      } catch (err) {
        setError("Could not load expenses. Is the server running?");
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <ExpenseList expenses={expenses} />}
    </div>
  );
}

export default App;