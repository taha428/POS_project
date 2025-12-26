const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Get all categories (public)
router.get('/', categoryController.getAllCategories);

// Get category by ID (public)
router.get('/:id', categoryController.getCategoryById);

// Create category (authenticated users)
router.post('/', authMiddleware, categoryController.createCategory);

// Update category (authenticated users)
router.put('/:id', authMiddleware, categoryController.updateCategory);

// Delete category (authenticated users)
router.delete('/:id', authMiddleware, categoryController.deleteCategory);

module.exports = router;
