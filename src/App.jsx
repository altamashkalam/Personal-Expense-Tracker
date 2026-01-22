import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");

  function addExpense(e) {
    e.preventDefault();

    if (title === "" || amount === "" || category === "") {
      return;
    }

    const expense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category,
    };

    setExpenses([...expenses, expense]);

    setTitle("");
    setAmount("");
    setCategory("");
  }

  const total = expenses.reduce((sum, item) => {
    return sum + item.amount;
  }, 0);

  return (
    <div>
      <h1>Personal Expense Tracker</h1>

      <form onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <br /><br />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
        </select>
        <br /><br />

        <button>Add Expense</button>
      </form>

      <hr />

      <h3>Filter Expenses</h3>

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
      </select>

      <h3>Expense List</h3>

      <ul>
        {expenses
          .filter((item) => {
            if (filter === "All") {
              return true;
            }
            return item.category === filter;
          })
          .map((item) => (
            <li key={item.id}>
              {item.title} - {item.amount} ({item.category})
              <button
                onClick={() =>
                  setExpenses(expenses.filter((e) => e.id !== item.id))
                }
              >
                Delete
              </button>
            </li>
          ))}
      </ul>

      <h3>Total Spent: {total}</h3>
    </div>
  );
}

export default App;
