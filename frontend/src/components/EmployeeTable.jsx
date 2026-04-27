export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">👥</span>
        <p>No employees found. Add one above!</p>
      </div>
    );
  }

  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const deptColor = (dept) => {
    const map = {
      Engineering: "#3b82f6", Marketing: "#f59e0b", Sales: "#10b981",
      HR: "#ec4899", Finance: "#8b5cf6", Operations: "#f97316",
      Design: "#06b6d4", Legal: "#6b7280",
    };
    return map[dept] || "#6b7280";
  };

  return (
    <div className="table-wrapper">
      <div className="table-header-row">
        <h2 className="table-title">Employee Directory</h2>
        <span className="badge">{employees.length} record{employees.length !== 1 ? "s" : ""}</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => (
              <tr key={emp.id} className="table-row">
                <td className="td-num">{idx + 1}</td>
                <td className="td-name">{emp.name}</td>
                <td className="td-email">{emp.email}</td>
                <td>
                  <span className="dept-tag" style={{ background: deptColor(emp.department) + "22", color: deptColor(emp.department), border: `1px solid ${deptColor(emp.department)}44` }}>
                    {emp.department}
                  </span>
                </td>
                <td className="td-salary">{fmt(emp.salary)}</td>
                <td className="td-actions">
                  <button className="btn-edit" onClick={() => onEdit(emp)} title="Edit">✏️ Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(emp.id, emp.name)} title="Delete">🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
