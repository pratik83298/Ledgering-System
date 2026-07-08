const express = require("express");
const router = express.Router();
const controller = require("../controllers/expenseController");

router.post("/create", controller.createExpense);
router.get("/all", controller.getAllExpenses);
router.get("/balances", controller.getBalances);
router.post("/settle", controller.settleDebt);
router.get("/settlements", controller.getSettlements);

module.exports = router;