import express from "express";
const app = express();

// Middleware to parse JSON bodies - MUST come first!
app.use(express.json());

// Import the employees router
import employeesRouter from "./routes/employees.js";

// Root route
app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

// Mount the employees router at /employees
app.use("/employees", employeesRouter);

// Error-handling middleware - MUST be last!
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

export default app;
