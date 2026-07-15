const { v4: uuidv4 } = require('uuid');

const departments = ['IT Department', 'CSE Department', 'CSD Department', 'AI/ML Department'];
const roles = {
  'IT Department': ['IT Support Engineer', 'System Administrator', 'Network Engineer'],
  'CSE Department': ['Software Engineer', 'Full Stack Developer', 'Backend Developer'],
  'CSD Department': ['Cloud Developer', 'Data Engineer', 'Security Analyst'],
  'AI/ML Department': ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist'],
};

const resources = [
  { id: 'res-1', name: 'MacBook Pro 16"', type: 'equipment', category: 'laptop', available: true, assignedTo: null },
  { id: 'res-2', name: 'MacBook Pro 14"', type: 'equipment', category: 'laptop', available: true, assignedTo: null },
  { id: 'res-3', name: 'Dell Monitor 27"', type: 'equipment', category: 'monitor', available: true, assignedTo: null },
  { id: 'res-4', name: 'Dell Monitor 27"', type: 'equipment', category: 'monitor', available: true, assignedTo: null },
  { id: 'res-5', name: 'Desk A-101', type: 'workspace', category: 'desk', available: true, assignedTo: null },
  { id: 'res-6', name: 'Desk A-102', type: 'workspace', category: 'desk', available: true, assignedTo: null },
  { id: 'res-7', name: 'Desk B-201', type: 'workspace', category: 'desk', available: true, assignedTo: null },
  { id: 'res-8', name: 'John Smith (Senior Dev)', type: 'mentor', category: 'mentor', department: 'CSE Department', available: true, assignedTo: null },
  { id: 'res-9', name: 'Sarah Chen (Cloud Lead)', type: 'mentor', category: 'mentor', department: 'CSD Department', available: true, assignedTo: null },
  { id: 'res-10', name: 'Mike Johnson (IT Lead)', type: 'mentor', category: 'mentor', department: 'IT Department', available: true, assignedTo: null },
  { id: 'res-11', name: 'Git & CI/CD Training', type: 'training', category: 'training', department: 'CSE Department', available: true, assignedTo: null },
  { id: 'res-12', name: 'Cloud Security Training', type: 'training', category: 'training', department: 'CSD Department', available: true, assignedTo: null },
  { id: 'res-13', name: 'AI/ML Model Basics', type: 'training', category: 'training', department: 'AI/ML Department', available: true, assignedTo: null },
  { id: 'res-14', name: 'Company Policy Handbook', type: 'training', category: 'training', department: null, available: true, assignedTo: null },
];

const sampleEmployees = [
  {
    id: uuidv4(),
    name: 'Alex Rivera',
    email: 'alex.rivera@company.com',
    department: 'CSE Department',
    role: 'Software Engineer',
    startDate: '2026-06-15',
    skills: ['JavaScript', 'React', 'Node.js'],
    status: 'onboarding',
    onboardingProgress: 60,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: 'Emily Watson',
    email: 'emily.watson@company.com',
    department: 'AI/ML Department',
    role: 'AI Engineer',
    startDate: '2026-06-20',
    skills: ['Content Writing', 'SEO', 'Social Media'],
    status: 'onboarding',
    onboardingProgress: 30,
    createdAt: new Date().toISOString(),
  },
];

const onboardingTasks = {};

function initSampleTasks() {
  sampleEmployees.forEach((emp) => {
    onboardingTasks[emp.id] = generateDefaultTasks(emp);
  });
}

function generateDefaultTasks(employee) {
  const baseTasks = [
    { id: uuidv4(), title: 'Complete HR paperwork', category: 'admin', completed: false, priority: 'high', estimatedDays: 1 },
    { id: uuidv4(), title: 'Set up email and accounts', category: 'it', completed: false, priority: 'high', estimatedDays: 1 },
    { id: uuidv4(), title: 'Review company policies', category: 'compliance', completed: false, priority: 'medium', estimatedDays: 2 },
    { id: uuidv4(), title: 'Meet your team', category: 'social', completed: false, priority: 'medium', estimatedDays: 3 },
    { id: uuidv4(), title: 'Complete security training', category: 'compliance', completed: false, priority: 'high', estimatedDays: 2 },
  ];

  const deptTasks = {
    'IT Department': [
      { id: uuidv4(), title: 'Set up IT support tools', category: 'technical', completed: false, priority: 'high', estimatedDays: 2 },
      { id: uuidv4(), title: 'Review network and access policies', category: 'technical', completed: false, priority: 'medium', estimatedDays: 3 },
      { id: uuidv4(), title: 'Shadow the service desk queue', category: 'technical', completed: false, priority: 'low', estimatedDays: 5 },
    ],
    'CSE Department': [
      { id: uuidv4(), title: 'Set up development environment', category: 'technical', completed: false, priority: 'high', estimatedDays: 2 },
      { id: uuidv4(), title: 'Review codebase architecture', category: 'technical', completed: false, priority: 'medium', estimatedDays: 5 },
      { id: uuidv4(), title: 'Complete first code review', category: 'technical', completed: false, priority: 'low', estimatedDays: 7 },
    ],
    'CSD Department': [
      { id: uuidv4(), title: 'Set up cloud workspace access', category: 'technical', completed: false, priority: 'high', estimatedDays: 2 },
      { id: uuidv4(), title: 'Review cloud security standards', category: 'technical', completed: false, priority: 'high', estimatedDays: 3 },
      { id: uuidv4(), title: 'Complete data pipeline walkthrough', category: 'technical', completed: false, priority: 'medium', estimatedDays: 5 },
    ],
    'AI/ML Department': [
      { id: uuidv4(), title: 'Set up Python and ML environment', category: 'technical', completed: false, priority: 'high', estimatedDays: 2 },
      { id: uuidv4(), title: 'Review model development workflow', category: 'technical', completed: false, priority: 'high', estimatedDays: 4 },
      { id: uuidv4(), title: 'Complete dataset access and privacy training', category: 'compliance', completed: false, priority: 'medium', estimatedDays: 3 },
    ],
  };

  return [...baseTasks, ...(deptTasks[employee.department] || [])];
}

initSampleTasks();

const managers = [
  {
    id: 'mgr-1',
    name: 'Arjun',
    email: 'arjun@company.com',
    password: 'password123',
    securityQuestion: 'What was the name of your first school?',
    securityAnswer: 'Delhi Public School'
  }
];

module.exports = {
  employees: sampleEmployees,
  resources,
  onboardingTasks,
  departments,
  roles,
  generateDefaultTasks,
  managers,
};
