const express = require("express");

const {
    getBudget,
    updateBudget
} = require("../controllers/budgetController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getBudget);
router.patch("/", updateBudget);

module.exports = router;