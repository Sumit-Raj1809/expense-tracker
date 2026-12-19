const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true,
        default: Date.now,
        validate: {
            validator: function (value) {
                const today = new Date()
                    .toLocaleDateString("en-CA", {
                        timeZone: "Asia/Kolkata"
                    });

                return value.toISOString().split("T")[0] <= today;
            },
            message: "Expense date cannot be in the future"
        }
    }
}, {
    timestamps: true
});

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;