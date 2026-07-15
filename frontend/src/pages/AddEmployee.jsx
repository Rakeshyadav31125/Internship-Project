import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const defaultMeta = {
  departments: ['IT Department', 'CSE Department', 'CSD Department', 'AI/ML Department'],
  roles: {
    'IT Department': ['IT Support Engineer', 'System Administrator', 'Network Engineer'],
    'CSE Department': ['Software Engineer', 'Full Stack Developer', 'Backend Developer'],
    'CSD Department': ['Cloud Developer', 'Data Engineer', 'Security Analyst'],
    'AI/ML Department': ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist'],
  },
};

export default function AddEmployee() {
  const navigate = useNavigate();
  const [meta, setMeta] = useState(defaultMeta);
  const [form, setForm] = useState({
    name: '',
    email: '',
    department: '',
    role: '',
    startDate: new Date().toISOString().split('T')[0],
    skills: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    api.getMeta()
      .then((apiMeta) => {
        setMeta({
          departments: [...new Set([...defaultMeta.departments, ...(apiMeta.departments || [])])],
          roles: { ...defaultMeta.roles, ...(apiMeta.roles || {}) },
        });
      })
      .catch(console.error);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === 'department') updated.role = '';
      return updated;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = {
        ...form,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      };
      const res = await api.createEmployee(data);
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div>
        <div className="page-header">
          <h2>Employee Created</h2>
          <p>AI has generated an onboarding plan and resource recommendations</p>
        </div>

        <div className="alert alert-success">
          {result.employee.name} has been added successfully. AI onboarding plan is ready.
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-title">🧑‍💻 AI Onboarding Plan</div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 16, fontSize: 14 }}>
              Estimated completion: <strong>{result.plan.estimatedCompletionDays} business days</strong>
            </p>
            {result.plan.phases.map((phase, i) => (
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
            <div className="card-title">📦 AI Resource Recommendations</div>
            {result.recommendations.map((rec, i) => (
              <div key={i} className="recommendation-item">
                <div className={`score-ring ${rec.score >= 90 ? 'score-high' : 'score-medium'}`}>
                  {rec.score}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <strong>{rec.resource.name}</strong>
                    <span className={`badge badge-${rec.priority}`}>{rec.priority}</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{rec.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
          <button className="btn btn-primary" onClick={() => navigate(`/employees/${result.employee.id}`)}>
            View Employee Details
          </button>
          <button className="btn btn-secondary" onClick={() => { setResult(null); setForm({ name: '', email: '', department: '', role: '', startDate: new Date().toISOString().split('T')[0], skills: '' }); }}>
            Add Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>Add New Employee</h2>
        <p>AI will auto-generate onboarding tasks and resource recommendations</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ maxWidth: 640 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@company.com" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Department *</label>
              <select name="department" value={form.department} onChange={handleChange} required>
                <option value="">Select department</option>
                {meta.departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Role *</label>
              <select name="role" value={form.role} onChange={handleChange} required disabled={!form.department}>
                <option value="">
                  {form.department ? 'Select role' : 'Select department first'}
                </option>
                {(meta.roles[form.department] || []).map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input name="startDate" type="date" value={form.startDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Skills (comma-separated)</label>
              <input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, Python" />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating & Generating AI Plan...' : 'Create Employee '}
          </button>
        </form>
      </div>
    </div>
  );
}
