const Item = require('../models/Item');
const AppError = require('../utils/AppError');
const { sendSuccess } = require('../utils/apiResponse');

/**
 * GET /api/items — list all items (public).
 */
async function listItems(req, res) {
  const items = await Item.find().sort({ createdAt: -1 });
  sendSuccess(res, 200, { items, count: items.length });
}

/**
 * POST /api/items — create an item (protected).
 */
async function createItem(req, res) {
  const { name, price, description } = req.body;
  const payload = { name };
  if (price !== undefined) payload.price = price;
  if (description !== undefined) payload.description = description;
  const item = await Item.create(payload);
  sendSuccess(res, 201, item);
}

/**
 * PUT /api/items/:id — partial update.
 */
async function updateItem(req, res) {
  const updates = {};
  if (req.body.name !== undefined) updates.name = req.body.name;
  if (req.body.price !== undefined) updates.price = req.body.price;
  if (req.body.description !== undefined) updates.description = req.body.description;

  if (Object.keys(updates).length === 0) {
    throw new AppError('Send at least one of: name, price, description', 400);
  }

  const item = await Item.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!item) {
    throw new AppError('Item not found', 404);
  }
  sendSuccess(res, 200, item);
}

/**
 * DELETE /api/items/:id
 */
async function deleteItem(req, res) {
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) {
    throw new AppError('Item not found', 404);
  }
  sendSuccess(res, 200, { message: 'Item deleted' });
}

module.exports = {
  listItems,
  createItem,
  updateItem,
  deleteItem,
};
