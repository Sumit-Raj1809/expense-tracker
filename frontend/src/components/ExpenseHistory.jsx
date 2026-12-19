function ExpenseHistory({
    expenses,
    startEditing,
    deleteExpense
}) {
    const categoryColors = {
        Food: "bg-orange-100 text-orange-700",
        Travel: "bg-blue-100 text-blue-700",
        Shopping: "bg-purple-100 text-purple-700",
        Bills: "bg-green-100 text-green-700"
    };

    return (
        <section className="bg-white p-6 rounded-xl shadow-sm">

            <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-semibold text-slate-800">
                    Expense History
                </h2>

                <span className="text-sm text-slate-500">
                    {expenses.length} expenses
                </span>
            </div>

            {expenses.length === 0 ? (
                <p className="text-center text-slate-400 py-8">
                    No expenses yet
                </p>
            ) : (
                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-slate-100 text-slate-600 text-sm">
                            <tr>
                                <th className="p-3">S.No.</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Amount</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Action</th>
                                <th className="px-4 py-3 text-left">
                                    Date
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {expenses.map((expense, index) => (
                                <tr
                                    key={expense._id}
                                    className="border-b border-slate-100 hover:bg-slate-50"
                                >
                                    <td className="p-3 text-slate-500">
                                        {index + 1}
                                    </td>

                                    <td className="p-3 font-medium">
                                        {expense.name}
                                    </td>

                                    <td className="p-3 font-semibold">
                                        ₹{expense.amount}
                                    </td>

                                    <td className="p-3">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[expense.category] ||
                                                "bg-slate-100 text-slate-700"
                                                }`}
                                        >
                                            {expense.category}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        <div className="flex gap-3">

                                            <button
                                                onClick={() => startEditing(expense)}
                                                className="text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteExpense(expense._id)}
                                                className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        {expense.date
                                            ? new Date(expense.date).toLocaleDateString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                                timeZone: "UTC"
                                            })
                                            : "Not recorded"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

        </section>
    );
}

export default ExpenseHistory;