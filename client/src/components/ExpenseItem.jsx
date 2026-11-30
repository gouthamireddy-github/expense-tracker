function ExpenseItem({ expense, onEdit, onDelete }) {
  const date = new Date(expense.date || expense.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="expense-item">
      <div className="expense-info">
        <strong>{expense.title}</strong>
        <small>
          <span className="tag">{expense.category}</span> {date}
        </small>
      </div>

      <div className="expense-right">
        <span className="amount">₹{expense.amount.toLocaleString("en-IN")}</span>
        <button className="btn small" onClick={() => onEdit(expense)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(expense._id)}>Delete</button>
      </div>
    </div>
  );
}

export default ExpenseItem;