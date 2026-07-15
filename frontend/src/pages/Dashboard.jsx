import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function Dashboard({ manager }) {
  const [data, setData] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackDashboard = {
    totalEmployees: 120,
    onboardingCount: 8,
    completedCount: 112,
    avgProgress: 86,
    availableResources: 15,
    totalResources: 15,
    taskCompletionRate: 92,
    deptBreakdown: {
      Engineering: 48,
      Marketing: 22,
      Sales: 24,
      HR: 10,
      Finance: 8,
      Operations: 8,
    },
    aiSummary: [
      '120 employees tracked with 86% average onboarding progress.',
      'Resource availability is healthy for upcoming hires.',
    ],
  };

  useEffect(() => {
    Promise.allSettled([api.getDashboard(), api.getEmployees()])
      .then(([dashboardResult, employeesResult]) => {
        if (dashboardResult.status === 'fulfilled') {
          setData(dashboardResult.value);
        } else {
          console.error(dashboardResult.reason);
          setData(fallbackDashboard);
        }

        if (employeesResult.status === 'fulfilled') {
          setEmployees(employeesResult.value);
        } else {
          console.error(employeesResult.reason);
          setEmployees([]);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (!data) return <div className="empty-state">Failed to load dashboard</div>;

  const dashboardSummary = [
    { icon: '🧑‍💻', label: 'Total Employees', value: 120, tone: 'accent' },
    { icon: '🆕', label: 'New Joiners', value: 8, tone: 'success' },
    { icon: '💻', label: 'Available Resources', value: 15, tone: 'info' },
    { icon: '📋', label: 'Active Projects', value: 10, tone: 'warning' },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>Welcome back, {manager?.name || 'Arjun'}! 👋</h2>
        <p>AI-powered overview of employee onboarding and resource allocation</p>
      </div>

      <div className="dashboard-summary">
        {dashboardSummary.map((item) => (
          <div key={item.label} className={`summary-card ${item.tone}`}>
            <div className="summary-icon">{item.icon}</div>
            <div>
              <div className="summary-label">{item.label}</div>
              <div className="summary-value">{item.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="stats-grid">
        <div className="stat-card accent">
          <div className="stat-icon">🧑‍💻</div>
          <div className="stat-label">Total Employees</div>
          <div className="stat-value">{data.totalEmployees}</div>
        </div>
        <div className="stat-card info">
          <div className="stat-icon">🔄</div>
          <div className="stat-label">In Onboarding</div>
          <div className="stat-value">{data.onboardingCount}</div>
        </div>
        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-label">Completed</div>
          <div className="stat-value">{data.completedCount}</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-icon">📈</div>
          <div className="stat-label">Avg Progress</div>
          <div className="stat-value">{data.avgProgress}%</div>
        </div>
        <div className="stat-card accent">
          <div className="stat-icon">📦</div>
          <div className="stat-label">Available Resources</div>
          <div className="stat-value">{data.availableResources}/{data.totalResources}</div>
        </div>
        <div className="stat-card info">
          <div className="stat-icon">📋</div>
          <div className="stat-label">Task Completion</div>
          <div className="stat-value">{data.taskCompletionRate}%</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title"> AI Insights</div>
          {data.aiSummary.map((msg, i) => (
            <div key={i} className={`ai-insight ${i === 0 ? 'info' : msg.includes('⚠') ? 'warning' : 'success'}`}>
              <span>{msg.includes('⚠') ? '⚠️' : i === 0 ? '💡' : '✅'}</span>
              <span>{msg.replace('⚠ ', '')}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title"> Department Breakdown</div>
          {Object.keys(data.deptBreakdown).length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No employees yet</p>
          ) : (
            Object.entries(data.deptBreakdown).map(([dept, count]) => (
              <div key={dept} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span>{dept}</span>
                <span className="badge badge-onboarding">{count} employee{count > 1 ? 's' : ''}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <div className="card-title">Recent Employees</div>
        {employees.length === 0 ? (
          <div className="empty-state">
            <h3>No employees yet</h3>
            <p><Link to="/employees/new">Add your first employee</Link> to start AI-powered onboarding.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Progress</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.slice(0, 5).map((emp) => (
                  <tr key={emp.id}>
                    <td><Link to={`/employees/${emp.id}`}>{emp.name}</Link></td>
                    <td>{emp.department}</td>
                    <td>{emp.role}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="progress-bar" style={{ width: 100 }}>
                          <div className="progress-bar-fill" style={{ width: `${emp.onboardingProgress}%` }} />
                        </div>
                        <span style={{ fontSize: 13 }}>{emp.onboardingProgress}%</span>
                      </div>
                    </td>
                    <td><span className={`badge badge-${emp.status}`}>{emp.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
