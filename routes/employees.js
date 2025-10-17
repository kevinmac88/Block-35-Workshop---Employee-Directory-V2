import express from "express";
const router = express.Router();

import employees from "#db/employees";

// GET /employees - returns all employees
router.get("/", (req, res) => {
  res.send(employees);
});

// GET /employees/random - returns a random employee
router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

// GET /employees/:id - returns a specific employee by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

// POST /employees - creates a new employee
router.post("/", (req, res) => {
  // First: check if body and name exist at all
  if (!req.body || !req.body.name) {
    return res.status(400).send("Name is required");
  }

  const { name } = req.body;

  // Second: check if name is a valid non-empty string
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).send("Name is required");
  }

  // Generate a unique ID
  const newId =
    employees.length > 0 ? Math.max(...employees.map((e) => e.id)) + 1 : 1;

  // Create the new employee object
  const newEmployee = {
    id: newId,
    name: name.trim(),
  };

  // Add the new employee to the array
  employees.push(newEmployee);

  // Send back the new employee with status 201 (Created)
  res.status(201).send(newEmployee);
});

export default router;
