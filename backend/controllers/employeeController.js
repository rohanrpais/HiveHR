const Employee = require("../models/employeeModel");

// Validation helper
const validate = ({ name, email, department, salary }) => {
  const errors = [];
  if (!name || name.trim() === "") errors.push("Name is required");
  if (!email || email.trim() === "") errors.push("Email is required");
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.push("Invalid email format");
  if (!department || department.trim() === "") errors.push("Department is required");
  if (!salary || isNaN(salary) || Number(salary) <= 0)
    errors.push("Salary must be a positive number");
  return errors;
};

// GET /employees
const getAllEmployees = async (req, res) => {
  try {
    const { search } = req.query;
    const employees = await Employee.getAll(search || "");
    res.json({ success: true, data: employees, count: employees.length });
  } catch (err) {
    console.error("getAllEmployees error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /employees/:id
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.getById(req.params.id);
    if (!employee)
      return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, data: employee });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /employees
const createEmployee = async (req, res) => {
  try {
    const { name, email, department, salary } = req.body;
    const errors = validate({ name, email, department, salary });
    if (errors.length > 0)
      return res.status(400).json({ success: false, message: errors.join(", ") });

    const id = await Employee.create({ name: name.trim(), email: email.trim(), department: department.trim(), salary: Number(salary) });
    const newEmployee = await Employee.getById(id);
    res.status(201).json({ success: true, message: "Employee added successfully", data: newEmployee });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY")
      return res.status(409).json({ success: false, message: "Email already exists" });
    console.error("createEmployee error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /employees/:id
const updateEmployee = async (req, res) => {
  try {
    const { name, email, department, salary } = req.body;
    const errors = validate({ name, email, department, salary });
    if (errors.length > 0)
      return res.status(400).json({ success: false, message: errors.join(", ") });

    const affected = await Employee.update(req.params.id, {
      name: name.trim(), email: email.trim(), department: department.trim(), salary: Number(salary),
    });
    if (!affected)
      return res.status(404).json({ success: false, message: "Employee not found" });

    const updated = await Employee.getById(req.params.id);
    res.json({ success: true, message: "Employee updated successfully", data: updated });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY")
      return res.status(409).json({ success: false, message: "Email already exists" });
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /employees/:id
const deleteEmployee = async (req, res) => {
  try {
    const affected = await Employee.delete(req.params.id);
    if (!affected)
      return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getAllEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee };
