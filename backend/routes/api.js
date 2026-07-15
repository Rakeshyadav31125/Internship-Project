const express = require('express');
const controller = require('../controllers/employeeController');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/auth/register', authController.registerManager);
router.post('/auth/login', authController.loginManager);
router.post('/auth/forgot-password', authController.forgotPassword);

router.get('/dashboard', controller.getDashboard);
router.get('/meta', controller.getMeta);

router.get('/employees', controller.getAllEmployees);
router.get('/employees/:id', controller.getEmployeeById);
router.post('/employees', controller.createEmployee);
router.put('/employees/:id', controller.updateEmployee);
router.delete('/employees/:id', controller.deleteEmployee);

router.get('/employees/:id/tasks', controller.getOnboardingTasks);
router.patch('/employees/:id/tasks/:taskId', controller.updateTask);
router.get('/employees/:id/plan', controller.getOnboardingPlan);
router.get('/employees/:id/recommendations', controller.getResourceRecommendations);

router.get('/resources', controller.getAllResources);
router.post('/resources/allocate', controller.allocateResource);
router.delete('/resources/:id/allocate', controller.deallocateResource);

module.exports = router;
