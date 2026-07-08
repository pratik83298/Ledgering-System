const express = require("express");
const router = express.Router();
const controller = require("../controllers/groupController");

router.post("/create", controller.createGroup);
router.get("/all", controller.getGroups);
router.delete("/:id", controller.deleteGroup);
router.get("/:id/members", controller.getGroupMembers);

module.exports = router;