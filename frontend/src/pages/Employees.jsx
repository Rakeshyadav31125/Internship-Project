import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEmployees()
      .then(setEmployees)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id, name) {
    if (!confirm(`Delete ${name}? This will release their allocated resources.`)) return;
    try {
      await api.deleteEmployee(id);
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <div className="loading">Loading employees...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Employees</h2>
        <p>Manage employee onboarding and track progress</p>
      </div>

      <div className="actions-row">
        <Link to="/employees/new" className="btn btn-primary">➕ Add New Employee</Link>
      </div>

      {employees.length === 0 ? (
        <div className="card empty-state">
          <h3>No employees found</h3>
          <p>Add a new employee to begin AI-powered onboarding.</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Start Date</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td><Link to={`/employees/${emp.id}`}>{emp.name}</Link></td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.role}</td>
                    <td>{emp.startDate}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="progress-bar" style={{ width: 80 }}>
                          <div className="progress-bar-fill" style={{ width: `${emp.onboardingProgress}%` }} />
                        </div>
                        <span style={{ fontSize: 13 }}>{emp.onboardingProgress}%</span>
                      </div>
                    </td>
                    <td><span className={`badge badge-${emp.status}`}>{emp.status}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/employees/${emp.id}`} className="btn btn-secondary btn-sm">View</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id, emp.name)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
