import { useState, useEffect, useCallback } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import SearchBar from "./components/SearchBar";
import Toast from "./components/Toast";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from "./services/api";
import "./App.css";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: "", type: "success" });
  const [search, setSearch] = useState("");

  const showToast = (message, type = "success") => setToast({ message, type });
  const clearToast = () => setToast({ message: "", type: "success" });

  const fetchEmployees = useCallback(async (q = "") => {
    try {
      setLoading(true);
      const res = await getEmployees(q);
      setEmployees(res.data.data);
    } catch {
      showToast("Failed to fetch employees", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  const handleSearch = (q) => {
    setSearch(q);
    fetchEmployees(q);
  };

  const handleSubmit = async (data) => {
    try {
      if (editData) {
        await updateEmployee(editData.id, data);
        showToast("Employee updated successfully!");
        setEditData(null);
      } else {
        await createEmployee(data);
        showToast("Employee added successfully!");
      }
      fetchEmployees(search);
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      showToast(msg, "error");
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteEmployee(id);
      showToast("Employee deleted.");
      fetchEmployees(search);
    } catch {
      showToast("Delete failed", "error");
    }
  };

  const handleEdit = (emp) => {
    setEditData(emp);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => setEditData(null);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="logo">🏢</span>
            <div>
              <h1>EmpTrack</h1>
              <p>Employee Information Management System</p>
            </div>
          </div>
          <div className="header-stat">
            <span className="stat-number">{employees.length}</span>
            <span className="stat-label">Employees</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Form */}
        <EmployeeForm onSubmit={handleSubmit} editData={editData} onCancel={handleCancel} />

        {/* Search */}
        <div className="section-gap">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Table */}
        <div className="section-gap">
          {loading ? (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading employees…</p>
            </div>
          ) : (
            <EmployeeTable employees={employees} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>DBMS Lab Project — Employee Management System</p>
      </footer>

      <Toast message={toast.message} type={toast.type} onClose={clearToast} />
    </div>
  );
}
