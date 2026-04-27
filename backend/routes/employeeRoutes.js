const express = require("express");
const router = express.Router();
const {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

// GET  /api/employees          - fetch all (supports ?search=)
// POST /api/employees          - create new employee
router.route("/").get(getAllEmployees).post(createEmployee);

// GET    /api/employees/:id    - fetch one
// PUT    /api/employees/:id    - update
// DELETE /api/employees/:id    - delete
router
  .route("/:id")
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
