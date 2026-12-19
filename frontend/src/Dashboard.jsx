import Header from "./components/Header";
import BudgetSummary from "./components/BudgetSummary";
import ExpenseHistory from "./components/ExpenseHistory";
import CategorySummary from "./components/CategorySummary";
import ExpenseForm from "./components/ExpenseForm";
import { fetchExpenses, createExpense, removeExpense, modifyExpense } from "./services/expenseService";
import { useState, useEffect } from "react";
import { fetchBudget, modifyBudget } from "./services/budgetService";

function Dashboard() {
  console.log("App rendered");
  const [budget, setBudget] = useState(1000);

  // Expense records
  const [expenses, setExpenses] = useState([]);

  // Form states
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [date, setDate] = useState(getTodayDate);
  const [selectedMonth, setSelectedMonth] = useState(
    getTodayDate().slice(0, 7)
  );
  useEffect(() => {
    fetchExpenses()
      .then(data => setExpenses(data))
      .catch(error => {
        console.error(error);
        setError("Unable to load expenses");
      });
  }, []);
  useEffect(() => {
    fetchBudget()
      .then(data => setBudget(data.amount))
      .catch(error => {
        console.error(error);
        setError("Unable to load budget");
      });
  }, []);
  const filteredExpenses = expenses.filter(expense =>
    expense.date &&
    expense.date.startsWith(selectedMonth)
  );
  const total = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount, 0
  );

  const foodTotal = filteredExpenses
    .filter(expense => expense.category === "Food")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const travelTotal = filteredExpenses
    .filter(expense => expense.category === "Travel")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const shoppingTotal = filteredExpenses
    .filter(expense => expense.category === "Shopping")
    .reduce((sum, expense) => sum + expense.amount, 0);

  const billsTotal = filteredExpenses
    .filter(expense => expense.category === "Bills")
    .reduce((sum, expense) => sum + expense.amount, 0);
  // Budget calculations
  const remaining = budget - total;
  const utilization = (total / budget) * 100;

  // Add new expense
  async function addExpense(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (name.trim() === "") {
      setError("Please enter an expense name");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid positive amount");
      return;
    }

    const newExpense = {
      name: name.trim(),
      amount: numericAmount,
      category: category,
      date: date
    };

    try {
      const savedExpense = await createExpense(newExpense);

      setExpenses(previousExpenses => [
        ...previousExpenses,
        savedExpense
      ]);

      setName("");
      setAmount("");
      setCategory("Food");
      setDate(getTodayDate());
      setError("");


    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  }
  async function deleteExpense(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      await removeExpense(id);

      setExpenses(previousExpenses =>
        previousExpenses.filter(expense => expense._id !== id)
      );

      setError("");

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  }
  function startEditing(expense) {
    setEditingId(expense._id);
    setName(expense.name);
    setAmount(String(expense.amount));
    setCategory(expense.category);
    setDate(expense.date ? expense.date.split("T")[0] : "");
    setError("");
  }
  async function updateExpense(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (name.trim() === "") {
      setError("Please enter an expense name");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid positive amount");
      return;
    }

    const updatedData = {
      name: name.trim(),
      amount: numericAmount,
      category: category,
      date: date
    };

    try {
      const response = await fetch(
        `http://localhost:9000/api/expenses/${editingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedData)
        }
      );

      const updatedExpense = await response.json();

      if (!response.ok) {
        throw new Error(
          updatedExpense.message || "Failed to update expense"
        );
      }

      setExpenses(previousExpenses =>
        previousExpenses.map(expense =>
          expense._id === editingId
            ? updatedExpense
            : expense
        )
      );

      setEditingId(null);
      setName("");
      setAmount("");
      setCategory("Food");
      setDate("");
      setError("");

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  }
  async function updateBudget(amount) {
    try {
      const updatedBudget = await modifyBudget(amount);

      setBudget(updatedBudget.amount);
      setError("");

      return true;

    } catch (error) {
      console.error(error);
      setError(error.message);

      return false;
    }
  }
  function cancelEditing() {
    setEditingId(null);
    setName("");
    setAmount("");
    setCategory("Food");
    setDate(getTodayDate());
    setError("");
  }
  return (
    <div className="min-h-screen bg-slate-100">

      <Header />

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Monthly Dashboard
          </h2>

          <input
            type="month"
            value={selectedMonth}
            max={getTodayDate().slice(0, 7)}
            onChange={event => setSelectedMonth(event.target.value)}
            className="border border-slate-300 rounded-lg p-2"
          />
        </div>

        <BudgetSummary
          budget={budget}
          total={total}
          remaining={remaining}
          utilization={utilization}
          updateBudget={updateBudget}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <ExpenseForm
            name={name}
            setName={setName}
            amount={amount}
            setAmount={setAmount}
            category={category}
            setCategory={setCategory}
            editingId={editingId}
            addExpense={addExpense}
            updateExpense={updateExpense}
            cancelEditing={cancelEditing}
            error={error}
            date={date}
            setDate={setDate}
          />

          <CategorySummary
            foodTotal={foodTotal}
            travelTotal={travelTotal}
            shoppingTotal={shoppingTotal}
            billsTotal={billsTotal}
          />

        </div>

        <ExpenseHistory
          expenses={filteredExpenses}
          startEditing={startEditing}
          deleteExpense={deleteExpense}
        />

      </main>
    </div>
  );
}
function getTodayDate() {
  return new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata"
  });
}

export default Dashboard;