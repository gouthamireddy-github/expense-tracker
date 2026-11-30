
function ExpenseItem({ expense }) {
    const date = new Date(expense.date || expense.CreatedAt).toLocaleDateString("en-IN");
    
   return (
    <div className="expense-item">
      <div>
        <strong>{expense.title}</strong>
        <br />
        <small>{expense.category} · {date}</small>
      </div>
      <span className="amount">₹{expense.amount}</span>
    </div>
  );
}

export default ExpenseItem;