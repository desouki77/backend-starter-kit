const express = require('express');
const { body, param } = require('express-validator');
const {
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Anyone can browse products
router.get('/', listProducts);

const mongoIdRule = param('id').isMongoId().withMessage('Invalid product id');

const productBodyRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a number greater than or equal to 0'),
  body('description').optional().isString().trim(),
];

const productUpdateRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a number greater than or equal to 0'),
  body('description').optional().isString().trim(),
];

// Writes require a valid JWT
router.post('/', protect, productBodyRules, validate, createProduct);
router.put('/:id', protect, mongoIdRule, productUpdateRules, validate, updateProduct);
router.delete('/:id', protect, mongoIdRule, validate, deleteProduct);

module.exports = router;
