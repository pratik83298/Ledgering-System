const db = require("../config/db");

// ---------------- CREATE EXPENSE ----------------
exports.createExpense = (data, callback) => {
  const { group_id, creator_id, amount, description, participants } = data;

  const expenseSql = `
    INSERT INTO expenses 
    (expense_group_id, expense_creator_id, expense_amount, expense_description)
    VALUES (?, ?, ?, ?)
  `;

  db.query(expenseSql, [group_id, creator_id, amount, description], (err, result) => {
    if (err) return callback(err);

    const expenseId = result.insertId;

    participants.forEach(p => {
      db.query(
        `INSERT INTO expense_participants 
        (participant_expense_id, participant_user_id, participant_share_amount)
        VALUES (?, ?, ?)`,
        [expenseId, p.user_id, p.share]
      );

      // CREATE TRANSACTION
      if (p.user_id !== creator_id) {
        db.query(
          `INSERT INTO transactions 
          (debtor_user_id, creditor_user_id, transaction_amount)
          VALUES (?, ?, ?)`,
          [p.user_id, creator_id, p.share]
        );
      }
    });

    callback(null);
  });
};

// ---------------- GET EXPENSES ----------------
exports.getAllExpenses = (callback) => {
  db.query("SELECT * FROM expenses", callback);
};

// ---------------- GET BALANCES (WORKING VERSION) ----------------
exports.getBalances = (group_id, callback) => {
  const sql = `
    SELECT debtor_user_id, creditor_user_id, SUM(amount) as amount FROM (

      SELECT debtor_user_id, creditor_user_id, transaction_amount as amount
      FROM transactions

      UNION ALL

      SELECT settlement_payer_id as debtor_user_id,
             settlement_payee_id as creditor_user_id,
             -settlement_amount as amount
      FROM settlements
      WHERE settlement_group_id = ?

    ) as combined
    GROUP BY debtor_user_id, creditor_user_id
  `;

  db.query(sql, [group_id], (err, data) => {
    if (err) return callback(err);

    const net = {};

    data.forEach(row => {
      const d = row.debtor_user_id;
      const c = row.creditor_user_id;
      const amt = Number(row.amount);

      const key = `${d}-${c}`;
      const reverseKey = `${c}-${d}`;

      if (net[reverseKey]) {
        const diff = net[reverseKey] - amt;

        if (diff > 0) net[reverseKey] = diff;
        else if (diff < 0) {
          delete net[reverseKey];
          net[key] = Math.abs(diff);
        } else {
          delete net[reverseKey];
        }
      } else {
        net[key] = (net[key] || 0) + amt;
      }
    });

    const result = [];

    for (let k in net) {
      if (net[k] > 0) {
        const [debtor, creditor] = k.split("-");
        result.push({
          debtor_user_id: Number(debtor),
          creditor_user_id: Number(creditor),
          amount: net[k]
        });
      }
    }

    callback(null, result);
  });
};

// ---------------- SETTLE ----------------
exports.settleDebt = (data, callback) => {
  const { group_id, payer_id, payee_id, amount } = data;

  const sql = `
    INSERT INTO settlements
    (settlement_group_id, settlement_payer_id, settlement_payee_id, settlement_amount)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [group_id, payer_id, payee_id, amount], (err) => {
    if (err) return callback(err);
    callback(null, "Settlement successful");
  });
};

// ---------------- GET SETTLEMENTS ----------------
exports.getSettlements = (group_id, callback) => {
  const sql = `
    SELECT *
    FROM settlements
    WHERE settlement_group_id = ?
    ORDER BY settlement_id DESC
  `;

  db.query(sql, [group_id], callback);
};