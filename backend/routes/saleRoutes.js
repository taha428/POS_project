const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const { authMiddleware } = require('../middleware/auth');

// Get all sales (authenticated users only)
router.get('/', authMiddleware, saleController.getAllSales);

// Get sales report
router.get('/report/summary', authMiddleware, saleController.getSalesReport);

// Get sale by ID
router.get('/:id', authMiddleware, saleController.getSaleById);

// Create sale (authenticated users only)
router.post('/', authMiddleware, saleController.createSale);

module.exports = router;
