const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authMiddleware } = require('../middleware/auth');

// Get dashboard statistics
router.get('/stats', authMiddleware, dashboardController.getDashboardStats);

// Get best selling products
router.get('/best-selling', authMiddleware, dashboardController.getBestSellingProducts);

// Get revenue by date
router.get('/revenue', authMiddleware, dashboardController.getRevenueByDate);

// Get inventory status
router.get('/inventory', authMiddleware, dashboardController.getInventoryStatus);

module.exports = router;
