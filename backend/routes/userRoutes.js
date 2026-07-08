const express = require("express");
const router = express.Router();

// ✅ THIS LINE WAS MISSING / WRONG
const controller = require("../controllers/userController");

// ROUTES
router.post("/create", controller.createUser);
router.get("/all", controller.getUsers);
router.delete("/:id", controller.deleteUser);

module.exports = router;