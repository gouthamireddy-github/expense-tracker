import { useState } from "react";

const CATEGORIES = [
  "food",
  "transportation",
  "entertainment",
  "utilities",
  "healthcare",
  "education",
  "personal care",
  "miscellaneous",
];

const todayLocal = () => new Date().toLocaleDateString("en-CA"); // yyyy-mm-dd

function ExpenseForm({ onSubmit, editingExpense, onCancel }) {
  const isEditing = Boolean(editingExpense);

  const [title, setTitle] = useState(editingExpense?.title || "");
  const [amount, setAmount] = useState(editingExpense?.amount ?? "");
  const [category, setCategory] = useState(editingExpense?.category || "miscellaneous");
  const [date, setDate] = useState(
    (editingExpense?.date || editingExpense?.createdAt || "").slice(0, 10) || todayLocal()
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onSubmit({ title, amount: Number(amount), category, date });
    setSaving(false);

    if (ok && !isEditing) {
      setTitle("");
      setAmount("");
      setDate(todayLocal());
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit expense" : "Add expense"}</h2>

      <div className="form-row">
        <input
          type="text"
          placeholder="Title (e.g. Lunch)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="form-row">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Saving..." : isEditing ? "Update" : "Add expense"}
        </button>
        {isEditing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ExpenseForm;