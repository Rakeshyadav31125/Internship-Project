const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Smart Onboarding & Resource Allocation API',
    version: '1.0.0',
    endpoints: {
      dashboard: 'GET /api/dashboard',
      employees: 'GET/POST /api/employees',
      resources: 'GET /api/resources',
      aiPlan: 'GET /api/employees/:id/plan',
      aiRecommendations: 'GET /api/employees/:id/recommendations',
    },
  });
});

app.use('/api', apiRoutes);

app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
