const { resources } = require('../data/store');

function generateOnboardingPlan(employee) {
  const { department, role, skills = [] } = employee;

  const plan = {
    employeeId: employee.id,
    generatedAt: new Date().toISOString(),
    estimatedCompletionDays: 0,
    phases: [],
    aiInsights: [],
  };

  const phases = [
    {
      name: 'Pre-boarding (Day 1-2)',
      tasks: [
        'Send welcome email with first-day schedule',
        'Prepare workstation and equipment',
        'Assign buddy/mentor from same department',
        'Share company handbook and org chart',
      ],
      priority: 'critical',
    },
    {
      name: 'Orientation (Day 3-5)',
      tasks: [
        'Company culture and values session',
        'Benefits and payroll overview',
        'IT security and compliance training',
        `Department-specific intro: ${department}`,
      ],
      priority: 'high',
    },
    {
      name: 'Role Integration (Week 2-3)',
      tasks: getRoleSpecificTasks(role, department, skills),
      priority: 'medium',
    },
    {
      name: 'Performance Ramp-up (Week 4+)',
      tasks: [
        'Set 30-60-90 day goals with manager',
        'First project assignment',
        'Mid-onboarding check-in survey',
        'Graduation from onboarding program',
      ],
      priority: 'medium',
    },
  ];

  plan.phases = phases;
  plan.estimatedCompletionDays = calculateEstimatedDays(department, role, skills);
  plan.aiInsights = generateInsights(employee, plan.estimatedCompletionDays);

  return plan;
}

function getRoleSpecificTasks(role, department, skills) {
  const taskMap = {
    'Software Engineer': [
      'Clone repos and set up local dev environment',
      'Complete architecture walkthrough',
      'Pick up first starter ticket (good-first-issue)',
      skills.includes('React') ? 'Join frontend guild meeting' : 'Review API documentation',
    ],
    'DevOps Engineer': [
      'Access CI/CD pipelines and monitoring dashboards',
      'Review infrastructure-as-code repos',
      'Shadow on-call rotation (read-only)',
    ],
    'Full Stack Developer': [
      'Set up frontend and backend repositories',
      'Complete API and database walkthrough',
      'Pick up first full-stack starter ticket',
    ],
    'Backend Developer': [
      'Set up backend services locally',
      'Review API contracts and database schema',
      'Complete first backend code review',
    ],
    'AI Engineer': [
      'Set up Python and ML tooling',
      'Review model training and deployment workflow',
      'Validate access to approved datasets',
    ],
    'Machine Learning Engineer': [
      'Set up experiment tracking tools',
      'Review feature pipeline documentation',
      'Run a baseline model training job',
    ],
    'Data Scientist': [
      'Set up notebook and analytics workspace',
      'Review data catalog and privacy rules',
      'Complete first exploratory analysis task',
    ],
    'Marketing Manager': [
      'Review current campaign performance metrics',
      'Meet with creative and analytics teams',
      'Audit brand assets and content calendar',
    ],
    'Sales Representative': [
      'Complete CRM certification',
      'Review top 10 accounts and pipeline',
      'Shadow 3 customer calls',
    ],
  };

  return taskMap[role] || [
    `Complete ${department} department training modules`,
    'Meet key stakeholders in your team',
    'Review role-specific documentation',
    'Schedule weekly 1:1 with manager',
  ];
}

function calculateEstimatedDays(department, role, skills) {
  let base = 21;
  const seniorRoles = ['Lead', 'Manager', 'Director'];
  if (seniorRoles.some((t) => role.includes(t))) base += 7;
  if (skills.length >= 4) base -= 3;
  if (department === 'CSE Department' || department === 'AI/ML Department') base += 3;
  return Math.max(14, Math.min(45, base));
}

function generateInsights(employee, estimatedDays) {
  const insights = [];

  if (employee.onboardingProgress < 30) {
    insights.push({
      type: 'warning',
      message: `${employee.name} is in early onboarding. Prioritize equipment and account setup within 48 hours.`,
    });
  }

  if (employee.skills?.length >= 4) {
    insights.push({
      type: 'success',
      message: `Strong skill profile detected. ${employee.name} may complete onboarding ~20% faster than average.`,
    });
  }

  insights.push({
    type: 'info',
    message: `Predicted onboarding completion: ${estimatedDays} business days based on role (${employee.role}) and department (${employee.department}).`,
  });

  const mentorAvailable = resources.some(
    (r) => r.type === 'mentor' && r.department === employee.department && r.available
  );
  if (!mentorAvailable) {
    insights.push({
      type: 'warning',
      message: `No mentor available for ${employee.department}. Consider cross-department mentoring or external coaching.`,
    });
  }

  return insights;
}

function recommendResources(employee) {
  const recommendations = [];
  const { department, role, skills = [] } = employee;

  const needsLaptop = resources.find((r) => r.category === 'laptop' && r.available);
  if (needsLaptop) {
    recommendations.push({
      resource: needsLaptop,
      score: 95,
      reason: 'Standard equipment for all new hires',
      priority: 'required',
    });
  }

  const needsMonitor = resources.find((r) => r.category === 'monitor' && r.available);
  if (needsMonitor) {
    recommendations.push({
      resource: needsMonitor,
      score: 90,
      reason: 'Dual monitor setup improves productivity by 20-30%',
      priority: 'recommended',
    });
  }

  const needsDesk = resources.find((r) => r.category === 'desk' && r.available);
  if (needsDesk) {
    recommendations.push({
      resource: needsDesk,
      score: 100,
      reason: 'Workspace assignment required for on-site employees',
      priority: 'required',
    });
  }

  const mentor = resources.find(
    (r) => r.type === 'mentor' && r.department === department && r.available
  );
  if (mentor) {
    recommendations.push({
      resource: mentor,
      score: 88,
      reason: `Department mentor match for ${department} — accelerates cultural integration`,
      priority: 'recommended',
    });
  }

  const deptTraining = resources.filter(
    (r) => r.type === 'training' && (r.department === department || r.department === null) && r.available
  );
  deptTraining.forEach((training) => {
    let score = 75;
    if (training.department === department) score = 92;
    if (role.includes('Engineer') && training.name.includes('Git')) score = 98;
    if (role.includes('Sales') && training.name.includes('CRM')) score = 98;

    recommendations.push({
      resource: training,
      score,
      reason: training.department
        ? `Role-aligned training for ${department} department`
        : 'Mandatory for all new employees',
      priority: training.department ? 'recommended' : 'required',
    });
  });

  recommendations.sort((a, b) => b.score - a.score);
  return recommendations;
}

function getDashboardAnalytics(employees, allResources, tasks) {
  const totalEmployees = employees.length;
  const onboardingCount = employees.filter((e) => e.status === 'onboarding').length;
  const completedCount = employees.filter((e) => e.status === 'completed').length;
  const avgProgress =
    totalEmployees > 0
      ? Math.round(employees.reduce((sum, e) => sum + (e.onboardingProgress || 0), 0) / totalEmployees)
      : 0;

  const availableResources = allResources.filter((r) => r.available).length;
  const allocatedResources = allResources.filter((r) => !r.available).length;

  const deptBreakdown = {};
  employees.forEach((e) => {
    deptBreakdown[e.department] = (deptBreakdown[e.department] || 0) + 1;
  });

  let totalTasks = 0;
  let completedTasks = 0;
  Object.values(tasks).forEach((taskList) => {
    totalTasks += taskList.length;
    completedTasks += taskList.filter((t) => t.completed).length;
  });

  return {
    totalEmployees,
    onboardingCount,
    completedCount,
    avgProgress,
    availableResources,
    allocatedResources,
    totalResources: allResources.length,
    deptBreakdown,
    taskCompletionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
    aiSummary: generateDashboardSummary(employees, avgProgress, availableResources),
  };
}

function generateDashboardSummary(employees, avgProgress, availableResources) {
  const messages = [];

  if (employees.length === 0) {
    return ['No employees in the system. Add your first hire to get started with AI-powered onboarding.'];
  }

  messages.push(`${employees.length} employee(s) tracked with ${avgProgress}% average onboarding progress.`);

  const behindSchedule = employees.filter((e) => e.onboardingProgress < 40 && e.status === 'onboarding');
  if (behindSchedule.length > 0) {
    messages.push(
      `⚠ ${behindSchedule.length} employee(s) may need attention: ${behindSchedule.map((e) => e.name).join(', ')}.`
    );
  }

  if (availableResources < 5) {
    messages.push('Resource pool running low. Review allocations to avoid onboarding delays.');
  } else {
    messages.push('Resource availability is healthy for upcoming hires.');
  }

  return messages;
}

module.exports = {
  generateOnboardingPlan,
  recommendResources,
  getDashboardAnalytics,
};
