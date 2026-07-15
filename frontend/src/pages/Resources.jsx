import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getResources(), api.getEmployees()])
      .then(([res, emps]) => {
        setResources(res);
        setEmployees(emps);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleDeallocate(id) {
    try {
      const updated = await api.deallocateResource(id);
      setResources((prev) => prev.map((r) => (r.id === id ? updated.resource : r)));
    } catch (err) {
      alert(err.message);
    }
  }

  function getEmployeeName(empId) {
    const emp = employees.find((e) => e.id === empId);
    return emp ? emp.name : 'Unknown';
  }

  const types = ['all', 'equipment', 'workspace', 'mentor', 'training'];
  const filtered = filter === 'all' ? resources : resources.filter((r) => r.type === filter);

  const availableCount = resources.filter((r) => r.available).length;
  const allocatedCount = resources.filter((r) => !r.available).length;

  if (loading) return <div className="loading">Loading resources...</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Resource Allocation</h2>
        <p>Manage equipment, workspaces, mentors, and training resources</p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="stat-card accent">
          <div className="stat-label">Total Resources</div>
          <div className="stat-value">{resources.length}</div>
        </div>
        <div className="stat-card success">
          <div className="stat-label">Available</div>
          <div className="stat-value">{availableCount}</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-label">Allocated</div>
          <div className="stat-value">{allocatedCount}</div>
        </div>
      </div>

      <div className="filter-tabs">
        {types.map((t) => (
          <button
            key={t}
            className={`filter-tab ${filter === t ? 'active' : ''}`}
            onClick={() => setFilter(t)}
          >
            {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>


      <div className="grid-3">
        {filtered.map((resource) => (
          <div key={resource.id} className="resource-card">
            <div className="resource-type">{resource.type}</div>
            <h4>{resource.name}</h4>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <span className={`badge ${resource.available ? 'badge-available' : 'badge-allocated'}`}>
                {resource.available ? 'Available' : 'Allocated'}
              </span>
              {resource.department && (
                <span className="badge badge-onboarding">{resource.department}</span>
              )}
            </div>
            {!resource.available && resource.assignedTo && (
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                Assigned to: <Link to={`/employees/${resource.assignedTo}`}>{getEmployeeName(resource.assignedTo)}</Link>
              </p>
            )}
            {!resource.available && (
              <button className="btn btn-secondary btn-sm" onClick={() => handleDeallocate(resource.id)}>
                Release Resource
              </button>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <h3>No resources in this category</h3>
        </div>
      )}
    </div>
  );
}
