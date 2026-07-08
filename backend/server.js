const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const groupRoutes = require("./routes/groupRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const routes = require("./routes/expenseRoutes");
app.use("/api/expenses", routes);

app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});