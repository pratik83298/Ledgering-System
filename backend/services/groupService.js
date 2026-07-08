const db = require("../config/db");

// CREATE GROUP + ADD CREATOR AS MEMBER
exports.createGroup = (data, cb) => {
  const sql = `
    INSERT INTO user_groups (group_name, group_created_by)
    VALUES (?, ?)
  `;

  db.query(sql, [data.name, data.creator], (err, res) => {
    if (err) return cb(err);

    const groupId = res.insertId;

    // 🔥 ADD CREATOR TO GROUP MEMBERS
    const memberSql = `
      INSERT INTO group_members (member_user_id, member_group_id)
      VALUES (?, ?)
    `;

    db.query(memberSql, [data.creator, groupId], (err2) => {
      if (err2) return cb(err2);

      cb(null, res);
    });
  });
};

// GET ALL GROUPS
exports.getGroups = (cb) => {
  db.query("SELECT * FROM user_groups", cb);
};

// GET GROUP MEMBERS
exports.getGroupMembers = (groupId, cb) => {
  const sql = `
    SELECT u.user_id, u.user_name, u.user_email
    FROM group_members gm
    JOIN users u ON gm.member_user_id = u.user_id
    WHERE gm.member_group_id = ?
  `;

  db.query(sql, [groupId], cb);
};

// DELETE GROUP
exports.deleteGroup = (id, cb) => {
  db.query("DELETE FROM user_groups WHERE group_id = ?", [id], (err, res) => {
    if (err) return cb(err);
    cb(null, res);
  });
};