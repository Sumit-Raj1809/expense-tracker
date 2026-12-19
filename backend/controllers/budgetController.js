const Budget = require("../models/Budget");

async function getBudget(req, res, next) {
    try {
        const budget = await Budget.findOne({
            user: req.user._id
        });

        res.status(200).json(
            budget || { amount: 1000 }
        );

    } catch (error) {
        next(error);
    }
}

async function updateBudget(req, res, next) {
    try {
        const { amount } = req.body || {};

        if (
            typeof amount !== "number" ||
            !Number.isFinite(amount) ||
            amount < 1
        ) {
            return res.status(400).json({
                message: "Please enter a valid budget"
            });
        }

        const budget = await Budget.findOneAndUpdate(
            { user: req.user._id },
            { $set: { amount } },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json(budget);

    } catch (error) {
        next(error);
    }
}

module.exports = { getBudget, updateBudget };