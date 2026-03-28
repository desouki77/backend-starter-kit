const Item = require('../models/Item');
const AppError = require('../utils/AppError');

/**
 * GET /api/items — list all items (public).
 */
async function listItems(req, res, next) {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/items — create an item (protected).
 */
async function createItem(req, res, next) {
  try {
    const { name, price, description } = req.body;
    const payload = { name };
    if (price !== undefined) payload.price = price;
    if (description !== undefined) payload.description = description;
    const item = await Item.create(payload);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/items/:id — partial update (only fields you send are changed).
 */
async function updateItem(req, res, next) {
  try {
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
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/items/:id — remove an item (protected).
 */
async function deleteItem(req, res, next) {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      throw new AppError('Item not found', 404);
    }
    res.json({ success: true, message: 'Item deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listItems,
  createItem,
  updateItem,
  deleteItem,
};
