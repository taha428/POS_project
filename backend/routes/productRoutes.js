const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Get all products (public)
router.get('/', productController.getAllProducts);

// Get product by ID (public)
router.get('/:id', productController.getProductById);

// Get low stock products
router.get('/alerts/low-stock', authMiddleware, productController.getLowStockProducts);

// Create product (authenticated users)
router.post('/', authMiddleware, productController.createProduct);

// Update product (authenticated users)
router.put('/:id', authMiddleware, productController.updateProduct);

// Delete product (authenticated users)
router.delete('/:id', authMiddleware, productController.deleteProduct);

module.exports = router;
