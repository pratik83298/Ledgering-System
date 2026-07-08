const service = require("../services/userService");

// CREATE USER
exports.createUser = (req, res) => {
  const { name, email, group_id } = req.body;

  // 🔥 BASIC VALIDATION
  if (!name || !email) {
    return res.status(400).send("Name and Email are required");
  }

  service.createUser({ name, email, group_id }, (err, result) => {
    if (err) {
      console.log("USER ERROR:", err);
      return res.status(500).send(err.sqlMessage || err.message);
    }

    res.json({
      message: "User Created",
      user_id: result.insertId   // 🔥 useful for frontend
    });
  });
};

// GET USERS (USED FOR NAME MAPPING)
exports.getUsers = (req, res) => {
  service.getUsers((err, data) => {
    if (err) {
      console.log("GET USERS ERROR:", err);
      return res.status(500).send(err);
    }

    res.json(data); // [{user_id, user_name, user_email}]
  });
};

// DELETE USER
exports.deleteUser = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).send("User ID is required");
  }

  service.deleteUser(id, (err, result) => {
    if (err) {
      console.log("DELETE ERROR:", err);
      return res.status(500).send(err.sqlMessage || err.message);
    }

    if (result.affectedRows === 0) {
      return res.status(404).send("User not found");
    }

    res.json({
      message: "User Deleted",
      user_id: Number(id)
    });
  });
};