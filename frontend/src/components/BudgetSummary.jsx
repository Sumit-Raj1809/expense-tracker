import { useState } from "react";
function BudgetSummary(props) {

        const [isEditing, setIsEditing] = useState(false);
        const [newBudget, setNewBudget] = useState("");


        // New functions

        function startBudgetEditing() {
            setNewBudget(String(props.budget));
            setIsEditing(true);
        }

        async function handleBudgetSave(event) {
            event.preventDefault();

            const amount = Number(newBudget);

            if (!Number.isFinite(amount) || amount < 1) {
                alert("Please enter a valid budget");
                return;
            }

            const success = await props.updateBudget(amount);

            if (success) {
                setIsEditing(false);
            }
        }

        function cancelBudgetEditing() {
            setIsEditing(false);
            setNewBudget("");
        }

        // Existing return statement
        return (
            <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-4">
                    Budget Summary
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    <div className="bg-white p-5 rounded-xl shadow-sm">

                        <div className="flex justify-between items-center">
                            <p className="text-sm text-slate-500">
                                Total Budget
                            </p>

                            {!isEditing && (
                                <button
                                    onClick={startBudgetEditing}
                                    className="text-indigo-600 text-sm font-medium cursor-pointer"
                                >
                                    Edit
                                </button>
                            )}
                        </div>

                        <p className="text-3xl font-bold text-indigo-600 mt-2">
                            ₹{props.budget}
                        </p>

                        {isEditing && (
                            <form onSubmit={handleBudgetSave} className="mt-3 space-y-2">

                                <input
                                    type="number"
                                    step="any"
                                    value={newBudget}
                                    onChange={event => setNewBudget(event.target.value)}
                                    className="w-full border border-slate-300 rounded-lg p-2"
                                />

                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="bg-indigo-600 text-white px-3 py-2 rounded-lg cursor-pointer"
                                    >
                                        Save
                                    </button>

                                    <button
                                        type="button"
                                        onClick={cancelBudgetEditing}
                                        className="bg-slate-200 px-3 py-2 rounded-lg cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                </div>

                            </form>
                        )}

                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Expense
                        </p>
                        <p className="text-3xl font-bold text-red-600 mt-2">
                            ₹{props.total}
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-sm text-slate-500">
                            Remaining Budget
                        </p>
                        <p className="text-3xl font-bold text-green-600 mt-2">
                            ₹{props.remaining}
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm">
                        <p className="text-sm text-slate-500">
                            Budget Utilization
                        </p>
                        <p className="text-3xl font-bold text-amber-600 mt-2">
                            {props.utilization.toFixed(2)}%
                        </p>

                        <div className="w-full bg-slate-200 h-2 rounded-full mt-3">
                            <div
                                className="bg-indigo-600 h-2 rounded-full"
                                style={{
                                    width: `${Math.min(props.utilization, 100)}%`
                                }}
                            />
                        </div>
                    </div>

                </div>
            </section>
        );
    }

    export default BudgetSummary;