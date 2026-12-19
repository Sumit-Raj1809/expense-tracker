const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    amount: {
        type: Number,
        required: true,
        min: 1,
        default: 1000
    }
});

const Budget = mongoose.model("Budget", budgetSchema);

module.exports = Budget;