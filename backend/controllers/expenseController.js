const service = require("../services/expenseService");

// CREATE EXPENSE
exports.createExpense = (req, res) => {
  service.createExpense(req.body, (err) => {
    if (err) {
      console.log("CREATE ERROR:", err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.send("Expense added");
  });
};

// GET ALL EXPENSES
exports.getAllExpenses = (req, res) => {
  service.getAllExpenses((err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
};

// GET BALANCES
exports.getBalances = (req, res) => {
  const group_id = req.query.group_id;

  if (!group_id) {
    return res.status(400).send("Group ID required");
  }

  service.getBalances(group_id, (err, data) => {
    if (err) {
      console.log("BALANCE ERROR:", err);
      return res.status(500).send(err);
    }

    res.json(data);
  });
};

// SETTLE
exports.settleDebt = (req, res) => {
  service.settleDebt(req.body, (err, result) => {
    if (err) {
      console.log("SETTLE ERROR:", err);
      return res.status(500).send(err.sqlMessage || err.message);
    }

    res.send(result);
  });
};

// GET SETTLEMENTS
exports.getSettlements = (req, res) => {
  const group_id = req.query.group_id;

  if (!group_id) {
    return res.status(400).send("Group ID required");
  }

  service.getSettlements(group_id, (err, data) => {
    if (err) {
      console.log("SETTLEMENT ERROR:", err);
      return res.status(500).send(err);
    }

    res.json(data);
  });
};