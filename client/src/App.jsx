import { useEffect, useState } from "react";
import { getExpenses, createExpense, updateExpense, deleteExpense } from "./api";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getExpenses();
        setExpenses(data);
      } catch {
        setError("Could not load expenses. Is the server running?");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Returns true on success so the form knows whether to clear itself
  const handleSubmit = async (formData) => {
    try {
      setError("");
      if (editing) {
        const { data: updated } = await updateExpense(editing._id, formData);
        setExpenses((prev) => prev.map((e) => (e._id === updated._id ? updated : e)));
        setEditing(null);
      } else {
        const { data: created } = await createExpense(formData);
        setExpenses((prev) => [created, ...prev]);
      }
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      setError("");
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e._id !== id));
      if (editing?._id === id) setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete");
    }
  };

  return (
    <div className="container">
      <header className="card total-card">
        <span>Total spent</span>
        <h1>₹{total.toLocaleString("en-IN")}</h1>
        <small>{expenses.length} expense{expenses.length !== 1 && "s"}</small>
      </header>

      <ExpenseForm
        key={editing?._id || "new"}
        onSubmit={handleSubmit}
        editingExpense={editing}
        onCancel={() => setEditing(null)}
      />

      {error && <p className="error">{error}</p>}

      <h2 className="section-title">Your expenses</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default App;