const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getStore, saveStore } = require('../models/store');
const { protect } = require('../middleware/auth');

// Create order (after payment)
router.post('/', protect, (req, res) => {
  const { items, shippingAddress, paymentMethod, totalAmount, paymentId } = req.body;

  if (!items || !items.length || !totalAmount) {
    return res.status(400).json({ success: false, message: 'Invalid order data' });
  }

  const store = getStore();

  // Reduce stock
  for (const item of items) {
    const product = store.products.find(p => p.id === item.productId);
    if (!product || product.stock < item.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${item.name || 'product'}`
      });
    }
    product.stock -= item.quantity;
  }

  const order = {
    id: uuidv4(),
    userId: req.user.id,
    userName: req.user.name,
    items,
    shippingAddress,
    paymentMethod: paymentMethod || 'card',
    paymentId: paymentId || `PAY_${Date.now()}`,
    totalAmount,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  store.orders.push(order);
  saveStore();

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    order
  });
});

// Get my orders
router.get('/my', protect, (req, res) => {
  const store = getStore();
  const orders = store.orders
    .filter(o => o.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ success: true, orders });
});

module.exports = router;