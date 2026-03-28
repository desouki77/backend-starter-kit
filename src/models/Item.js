const mongoose = require('mongoose');

/**
 * Generic "Item" resource — not tied to e-commerce. Use it for products, inventory rows,
 * catalog entries, tasks, or any named entity; add fields later if your domain needs them.
 */
const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    price: {
      type: Number,
      min: [0, 'Price cannot be negative'],
      // Omit when not applicable (e.g. non-monetary items)
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
