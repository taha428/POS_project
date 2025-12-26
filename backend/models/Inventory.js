const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    unique: true,
  },
  quantity: {
    type: Number,
    default: 0,
  },
  lastRestockDate: {
    type: Date,
    default: null,
  },
  history: [{
    type: {
      type: String,
      enum: ['sale', 'restock', 'adjustment', 'return'],
    },
    quantityChange: Number,
    reference: String,
    date: {
      type: Date,
      default: Date.now,
    },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Inventory', inventorySchema);
