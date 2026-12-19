const Expense = require("../models/Expense");

async function getExpenses(req, res, next) {
    try {
        const expenses = await Expense.find({
            user: req.user._id
        });

        res.status(200).json(expenses);

    } catch (error) {
        next(error);
    }
}

async function createExpense(req, res, next) {
    try {
        const { name, amount, category, date } = req.body || {};

        const expense = await Expense.create({
            user: req.user._id,
            name,
            amount,
            category,
            date
        });

        res.status(201).json(expense);

    } catch (error) {
        next(error);
    }
}

async function updateExpense(req, res, next) {
    try {
        const { name, amount, category, date } = req.body || {};

        const updatedExpense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            { name, amount, category, date },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json(updatedExpense);

    } catch (error) {
        next(error);
    }
}

async function deleteExpense(req, res, next) {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense
};