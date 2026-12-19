import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function CategorySummary({
    foodTotal,
    travelTotal,
    shoppingTotal,
    billsTotal
}) {
    const data = [
        { name: "Food", value: foodTotal },
        { name: "Travel", value: travelTotal },
        { name: "Shopping", value: shoppingTotal },
        { name: "Bills", value: billsTotal }
    ];

    const COLORS = [
        "#4f46e5",
        "#0ea5e9",
        "#f59e0b",
        "#10b981"
    ];

    const total = data.reduce(
        (sum, item) => sum + item.value, 0
    );

    return (
        <section className="bg-white p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold text-slate-800 mb-4">
                Category Summary
            </h2>

            {total > 0 ? (
                <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={65}
                                outerRadius={95}
                            >
                                {data.map((item, index) => (
                                    <Cell
                                        key={item.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="h-64 flex items-center justify-center text-slate-400">
                    No expenses yet
                </div>
            )}

            <div className="space-y-3 mt-4">
                {data.map((item, index) => (
                    <div
                        key={item.name}
                        className="flex items-center justify-between"
                    >
                        <div className="flex items-center gap-3">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{
                                    backgroundColor: COLORS[index]
                                }}
                            />

                            <span className="text-slate-600">
                                {item.name}
                            </span>
                        </div>

                        <span className="font-semibold text-slate-800">
                            ₹{item.value}
                        </span>
                    </div>
                ))}
            </div>

        </section>
    );
}

export default CategorySummary;