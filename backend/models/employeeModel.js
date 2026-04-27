const db = require("../config/db");

const Employee = {
  // Get all employees (with optional search)
  getAll: async (search = "") => {
    let query = "SELECT * FROM employees";
    let params = [];

    if (search) {
      query += " WHERE name LIKE ? OR department LIKE ?";
      params = [`%${search}%`, `%${search}%`];
    }

    query += " ORDER BY created_at DESC";
    const [rows] = await db.execute(query, params);
    return rows;
  },

  // Get single employee by ID
  getById: async (id) => {
    const [rows] = await db.execute(
      "SELECT * FROM employees WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  // Create new employee
  create: async ({ name, email, department, salary }) => {
    const [result] = await db.execute(
      "INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)",
      [name, email, department, salary]
    );
    return result.insertId;
  },

  // Update employee
  update: async (id, { name, email, department, salary }) => {
    const [result] = await db.execute(
      "UPDATE employees SET name = ?, email = ?, department = ?, salary = ? WHERE id = ?",
      [name, email, department, salary, id]
    );
    return result.affectedRows;
  },

  // Delete employee
  delete: async (id) => {
    const [result] = await db.execute(
      "DELETE FROM employees WHERE id = ?",
      [id]
    );
    return result.affectedRows;
  },
};

module.exports = Employee;
