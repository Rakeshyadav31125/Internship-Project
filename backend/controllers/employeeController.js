const { v4: uuidv4 } = require('uuid');
const {
  employees,
  resources,
  onboardingTasks,
  departments,
  roles,
  generateDefaultTasks,
} = require('../data/store');
const {
  generateOnboardingPlan,
  recommendResources,
  getDashboardAnalytics,
} = require('../services/aiService');

function getAllEmployees(req, res) {
  res.json(employees);
}

function getEmployeeById(req, res) {
  const employee = employees.find((e) => e.id === req.params.id);
  if (!employee) return res.status(404).json({ error: 'Employee not found' });
  res.json(employee);
}

function createEmployee(req, res) {
  const { name, email, department, role, startDate, skills } = req.body;

  if (!name || !email || !department || !role) {
    return res.status(400).json({ error: 'Name, email, department, and role are required' });
  }

  const employee = {
    id: uuidv4(),
    name,
    email,
    department,
    role,
    startDate: startDate || new Date().toISOString().split('T')[0],
    skills: skills || [],
    status: 'onboarding',
    onboardingProgress: 0,
    createdAt: new Date().toISOString(),
  };

  employees.push(employee);
  onboardingTasks[employee.id] = generateDefaultTasks(employee);

  const plan = generateOnboardingPlan(employee);
  const recommendations = recommendResources(employee);

  res.status(201).json({ employee, plan, recommendations });
}

function updateEmployee(req, res) {
  const index = employees.findIndex((e) => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Employee not found' });

  const allowed = ['name', 'email', 'department', 'role', 'startDate', 'skills', 'status', 'onboardingProgress'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) employees[index][field] = req.body[field];
  });

  if (employees[index].onboardingProgress >= 100) {
    employees[index].status = 'completed';
  }

  res.json(employees[index]);
}

function deleteEmployee(req, res) {
  const index = employees.findIndex((e) => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Employee not found' });

  resources.forEach((r) => {
    if (r.assignedTo === req.params.id) {
      r.available = true;
      r.assignedTo = null;
    }
  });

  delete onboardingTasks[req.params.id];
  employees.splice(index, 1);
  res.json({ message: 'Employee deleted' });
}

function getOnboardingTasks(req, res) {
  const tasks = onboardingTasks[req.params.id];
  if (!tasks) return res.status(404).json({ error: 'Tasks not found for this employee' });
  res.json(tasks);
}

function updateTask(req, res) {
  const tasks = onboardingTasks[req.params.id];
  if (!tasks) return res.status(404).json({ error: 'Tasks not found' });

  const task = tasks.find((t) => t.id === req.params.taskId);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  if (req.body.completed !== undefined) task.completed = req.body.completed;

  const completed = tasks.filter((t) => t.completed).length;
  const progress = Math.round((completed / tasks.length) * 100);

  const emp = employees.find((e) => e.id === req.params.id);
  if (emp) {
    emp.onboardingProgress = progress;
    if (progress >= 100) emp.status = 'completed';
  }

  res.json({ task, progress });
}

function getOnboardingPlan(req, res) {
  const employee = employees.find((e) => e.id === req.params.id);
  if (!employee) return res.status(404).json({ error: 'Employee not found' });
  res.json(generateOnboardingPlan(employee));
}

function getResourceRecommendations(req, res) {
  const employee = employees.find((e) => e.id === req.params.id);
  if (!employee) return res.status(404).json({ error: 'Employee not found' });
  res.json(recommendResources(employee));
}

function getAllResources(req, res) {
  res.json(resources);
}

function allocateResource(req, res) {
  const { resourceId, employeeId } = req.body;
  const resource = resources.find((r) => r.id === resourceId);
  const employee = employees.find((e) => e.id === employeeId);

  if (!resource) return res.status(404).json({ error: 'Resource not found' });
  if (!employee) return res.status(404).json({ error: 'Employee not found' });
  if (!resource.available) return res.status(409).json({ error: 'Resource already allocated' });

  resource.available = false;
  resource.assignedTo = employeeId;
  res.json({ message: 'Resource allocated', resource });
}

function deallocateResource(req, res) {
  const resource = resources.find((r) => r.id === req.params.id);
  if (!resource) return res.status(404).json({ error: 'Resource not found' });

  resource.available = true;
  resource.assignedTo = null;
  res.json({ message: 'Resource deallocated', resource });
}

function getDashboard(req, res) {
  res.json(getDashboardAnalytics(employees, resources, onboardingTasks));
}

function getMeta(req, res) {
  res.json({ departments, roles });
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getOnboardingTasks,
  updateTask,
  getOnboardingPlan,
  getResourceRecommendations,
  getAllResources,
  allocateResource,
  deallocateResource,
  getDashboard,
  getMeta,
};
