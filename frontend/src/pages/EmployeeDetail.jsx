import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';

export default function EmployeeDetail() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [plan, setPlan] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('tasks');

  useEffect(() => {
    Promise.all([
      api.getEmployee(id),
      api.getTasks(id),
      api.getPlan(id),
      api.getRecommendations(id),
    ])
      .then(([emp, t, p, recs]) => {
        setEmployee(emp);
        setTasks(t);
        setPlan(p);
        setRecommendations(recs);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  async function toggleTask(taskId, completed) {
    try {
      const { task, progress } = await api.updateTask(id, taskId, { completed: !completed });
      setTasks((prev) => prev.map((t) => (t.id === taskId ? task : t)));
      setEmployee((prev) => ({ ...prev, onboardingProgress: progress }));
    } catch (err) {
      alert(err.message);
    }
  }

  async function allocateResource(resourceId) {
    try {
      await api.allocateResource(resourceId, id);
      const recs = await api.getRecommendations(id);
      setRecommendations(recs);
      alert('Resource allocated successfully!');
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <div className="loading">Loading employee details...</div>;
  if (!employee) return <div className="empty-state"><h3>Employee not found</h3><Link to="/employees">Back to list</Link></div>;

  const tabs = [
    { key: 'tasks', label: '📋 Onboarding Tasks' },
    { key: 'plan', label: '🤖 AI Plan' },
    { key: 'resources', label: '📦 Resource Recommendations' },
  ];

  return (
    <div>
      <div className="page-header">
        <Link to="/employees" style={{ fontSize: 14, marginBottom: 8, display: 'inline-block' }}>← Back to Employees</Link>
        <h2>{employee.name}</h2>
        <p>{employee.role} · {employee.department} · {employee.email}</p>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>Onboarding Progress</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="progress-bar" style={{ width: 200 }}>
                <div className="progress-bar-fill" style={{ width: `${employee.onboardingProgress}%` }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: 18 }}>{employee.onboardingProgress}%</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className={`badge badge-${employee.status}`}>{employee.status}</span>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Started: {employee.startDate}</span>
          </div>
        </div>
        {employee.skills?.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>Skills</div>
            <div className="skills-tags">
              {employee.skills.map((s) => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="filter-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`filter-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'tasks' && (
        <div className="card">
          <div className="card-title">Onboarding Checklist</div>
          {tasks.map((task) => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id, task.completed)}
              />
              <div style={{ flex: 1 }}>
                <div className="task-title" style={{ fontWeight: 500 }}>{task.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {task.category} · ~{task.estimatedDays} day{task.estimatedDays > 1 ? 's' : ''}
                </div>
              </div>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'plan' && plan && (
        <div className="grid-2">
          <div className="card">
            <div className="card-title">🤖 AI-Generated Onboarding Plan</div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14 }}>
              Estimated completion: <strong style={{ color: 'var(--accent-light)' }}>{plan.estimatedCompletionDays} business days</strong>
            </p>
            {plan.phases.map((phase, i) => (
              <div key={i} className="phase-item">
                <h4>{phase.name}</h4>
                <ul>
                  {phase.tasks.map((task, j) => (
                    <li key={j}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">💡 AI Insights</div>
            {plan.aiInsights.map((insight, i) => (
              <div key={i} className={`ai-insight ${insight.type}`}>
                <span>{insight.type === 'warning' ? '⚠️' : insight.type === 'success' ? '✅' : '💡'}</span>
                <span>{insight.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="card">
          <div className="card-title">📦 AI Resource Recommendations</div>
          {recommendations.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No recommendations available</p>
          ) : (
            recommendations.map((rec, i) => (
              <div key={i} className="recommendation-item">
                <div className={`score-ring ${rec.score >= 90 ? 'score-high' : 'score-medium'}`}>
                  {rec.score}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <strong>{rec.resource.name}</strong>
                    <span className={`badge badge-${rec.priority}`}>{rec.priority}</span>
                    <span className={`badge ${rec.resource.available ? 'badge-available' : 'badge-allocated'}`}>
                      {rec.resource.available ? 'available' : 'allocated'}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{rec.reason}</p>
                </div>
                {rec.resource.available && (
                  <button className="btn btn-primary btn-sm" onClick={() => allocateResource(rec.resource.id)}>
                    Allocate
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
