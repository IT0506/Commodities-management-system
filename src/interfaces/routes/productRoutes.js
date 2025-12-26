const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../../infrastructure/middleware/authMiddleware');

// All routes require login
router.use(authMiddleware);

router.get('/', productController.getAll);          // Get all products
router.post('/', productController.add);           // Add product
router.put('/:id', productController.update);      // Update product
router.delete('/:id', productController.delete);   // Delete product

module.exports = router;
