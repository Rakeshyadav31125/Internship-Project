const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const fallback =
      res.status >= 500
        ? 'Server error. Please make sure the backend is running on http://localhost:5000.'
        : `Request failed: ${res.status}`;
    throw new Error(err.error || fallback);
  }
  return res.json();
}

export const api = {
  getDashboard: () => request('/dashboard'),
  getMeta: () => request('/meta'),
  getEmployees: () => request('/employees'),
  getEmployee: (id) => request(`/employees/${id}`),
  createEmployee: (data) => request('/employees', { method: 'POST', body: JSON.stringify(data) }),
  updateEmployee: (id, data) => request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteEmployee: (id) => request(`/employees/${id}`, { method: 'DELETE' }),
  getTasks: (id) => request(`/employees/${id}/tasks`),
  updateTask: (empId, taskId, data) =>
    request(`/employees/${empId}/tasks/${taskId}`, { method: 'PATCH', body: JSON.stringify(data) }),
  getPlan: (id) => request(`/employees/${id}/plan`),
  getRecommendations: (id) => request(`/employees/${id}/recommendations`),
  getResources: () => request('/resources'),
  allocateResource: (resourceId, employeeId) =>
    request('/resources/allocate', { method: 'POST', body: JSON.stringify({ resourceId, employeeId }) }),
  deallocateResource: (id) => request(`/resources/${id}/allocate`, { method: 'DELETE' }),
  login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  forgotPassword: (data) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify(data) }),
};
