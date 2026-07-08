const service = require("../services/groupService");

// CREATE GROUP
exports.createGroup = (req, res) => {
  service.createGroup(req.body, (err) => {
    if (err) {
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.send("Group Created");
  });
};

// GET GROUPS
exports.getGroups = (req, res) => {
  service.getGroups((err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
};

// GET GROUP MEMBERS
exports.getGroupMembers = (req, res) => {
  const groupId = req.params.id;

  service.getGroupMembers(groupId, (err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
};

// 🔥 DELETE GROUP (ADD THIS)
exports.deleteGroup = (req, res) => {
  const id = req.params.id;

  service.deleteGroup(id, (err) => {
    if (err) {
      console.log("GROUP DELETE ERROR:", err);
      return res.status(500).send(err.sqlMessage || err.message);
    }
    res.send("Group Deleted");
  });
};