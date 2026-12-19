function ExpenseForm({
    name,
    setName,
    amount,
    setAmount,
    category,
    setCategory,
    editingId,
    addExpense,
    updateExpense,
    cancelEditing,
    error,
    date,
    setDate
}) {
    return (
        <section className="bg-white p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold text-slate-800 mb-5">
                {editingId === null ? "Add Expense" : "Edit Expense"}
            </h2>

            <form
                onSubmit={editingId === null ? addExpense : updateExpense}
                className="space-y-4"
            >

                <div>
                    <label htmlFor="expense-name" className="block text-sm font-medium text-slate-700 mb-2">
                        Expense Name
                    </label>

                    <input
                        id="expense-name"
                        type="text"
                        placeholder="Enter expense name"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label htmlFor="expense-amount" className="block text-sm font-medium text-slate-700 mb-2">
                        Amount (₹)
                    </label>

                    <input
                        id="expense-amount"
                        type="number"
                        step="any"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={event => setAmount(event.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label htmlFor="expense-category" className="block text-sm font-medium text-slate-700 mb-2">
                        Category
                    </label>

                    <select
                        id="expense-category"
                        value={category}
                        onChange={event => setCategory(event.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills</option>
                    </select>
                </div>
                <div>
                    <label
                        htmlFor="date"
                        className="block text-sm font-medium text-slate-700 mb-1"
                    >
                        Expense Date
                    </label>

                    <input
                        type="date"
                        id="date"
                        value={date}
                        onChange={event => setDate(event.target.value)}
                        max={new Date().toLocaleDateString("en-CA", {
                            timeZone: "Asia/Kolkata"
                        })}
                        className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium p-3 rounded-lg cursor-pointer transition-colors"
                >
                    {editingId === null ? "+ Add Expense" : "Update Expense"}
                </button>

                {editingId !== null && (
                    <button
                        type="button"
                        onClick={cancelEditing}
                        className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 p-3 rounded-lg cursor-pointer transition-colors"
                    >
                        Cancel
                    </button>
                )}

            </form>

            {error && (
                <p className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm" role="alert">
                    {error}
                </p>
            )}

        </section>
    );
}

export default ExpenseForm;