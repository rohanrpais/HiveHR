import { useState, useEffect } from "react";

const EMPTY = { name: "", email: "", department: "", salary: "" };
const DEPARTMENTS = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations", "Design", "Legal"];

export default function EmployeeForm({ onSubmit, editData, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name || "",
        email: editData.email || "",
        department: editData.department || "",
        salary: editData.salary || "",
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [editData]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.department) e.department = "Department is required";
    if (!form.salary || isNaN(form.salary) || Number(form.salary) <= 0)
      e.salary = "Enter a valid salary";
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await onSubmit({ ...form, salary: Number(form.salary) });
    setLoading(false);
    if (!editData) setForm(EMPTY);
  };

  return (
    <div className="form-card">
      <h2 className="form-title">
        {editData ? "✏️ Edit Employee" : "➕ Add New Employee"}
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange}
              placeholder="e.g. Priya Sharma" className={errors.name ? "input-err" : ""} />
            {errors.name && <span className="err-msg">{errors.name}</span>}
          </div>

          <div className="field">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={handleChange}
              placeholder="e.g. priya@company.com" className={errors.email ? "input-err" : ""} />
            {errors.email && <span className="err-msg">{errors.email}</span>}
          </div>

          <div className="field">
            <label>Department</label>
            <select name="department" value={form.department} onChange={handleChange}
              className={errors.department ? "input-err" : ""}>
              <option value="">-- Select Department --</option>
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select>
            {errors.department && <span className="err-msg">{errors.department}</span>}
          </div>

          <div className="field">
            <label>Salary (₹)</label>
            <input name="salary" type="number" value={form.salary} onChange={handleChange}
              placeholder="e.g. 75000" min="1" className={errors.salary ? "input-err" : ""} />
            {errors.salary && <span className="err-msg">{errors.salary}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Saving…" : editData ? "Update Employee" : "Add Employee"}
          </button>
          {editData && (
            <button type="button" className="btn-ghost" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
