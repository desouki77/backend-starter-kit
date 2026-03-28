const express = require('express');
const { body, param } = require('express-validator');
const {
  listItems,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/itemController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// Public read — useful for catalogs, dashboards, etc.
router.get('/', listItems);

const mongoIdRule = param('id').isMongoId().withMessage('Invalid item id');

// Create: only name is required; price/description are optional for different use cases
const itemCreateRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a number greater than or equal to 0'),
  body('description').optional().isString().trim(),
];

const itemUpdateRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a number greater than or equal to 0'),
  body('description').optional().isString().trim(),
];

// Writes require a valid JWT
router.post('/', protect, itemCreateRules, validate, createItem);
router.put('/:id', protect, mongoIdRule, itemUpdateRules, validate, updateItem);
router.delete('/:id', protect, mongoIdRule, validate, deleteItem);

module.exports = router;
