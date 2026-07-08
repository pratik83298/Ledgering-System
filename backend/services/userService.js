const db = require("../config/db");

// CREATE USER + OPTIONAL GROUP ASSIGN
exports.createUser = (data, cb) => {
  const sql = `
    INSERT INTO users 
    (user_name, user_email, user_password_hash)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [data.name, data.email, "dummy"], (err, res) => {
    if (err) return cb(err);

    const userId = res.insertId;

    // ADD TO GROUP IF SELECTED
    if (data.group_id) {
      const groupSql = `
        INSERT INTO group_members (member_user_id, member_group_id)
        VALUES (?, ?)
      `;

      db.query(groupSql, [userId, data.group_id], (err2) => {
        if (err2) return cb(err2);
        cb(null, res);
      });
    } else {
      cb(null, res);
    }
  });
};

// 🔥 GET USERS (OPTIMIZED FOR FRONTEND NAME MAPPING)
exports.getUsers = (cb) => {
  const sql = `
    SELECT user_id, user_name, user_email
    FROM users
  `;

  db.query(sql, cb);
};

// DELETE USER
exports.deleteUser = (id, cb) => {
  db.query("DELETE FROM users WHERE user_id = ?", [id], (err, res) => {
    if (err) return cb(err);
    cb(null, res);
  });
};