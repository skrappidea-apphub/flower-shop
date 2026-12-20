const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getStore, saveStore } = require('../models/store');
const { protect } = require('../middleware/auth');

// Create order with delivery slot + payment
router.post('/', protect, (req, res) => {
  const { items, shippingAddress, paymentMethod, totalAmount, paymentId, deliveryDate, deliverySlot } = req.body;

  if (!items || !items.length || !totalAmount || !deliveryDate) {
    return res.status(400).json({ success: false, message: 'Items, amount and delivery date required' });
  }

  const store = getStore();

  // Reduce stock
  for (const item of items) {
    const product = store.products.find(p => p.id === item.productId);
    if (!product || product.stock < item.quantity) {
      return res.status(400).json({ success: false, message: `Insufficient stock for ${item.name}` });
    }
    product.stock -= item.quantity;
  }

  const order = {
    id: uuidv4(),
    userId: req.user.id,
    userName: req.user.name,
    items,
    shippingAddress,
    paymentMethod: paymentMethod || 'razorpay',
    paymentId: paymentId || `pay_${Date.now()}`,
    totalAmount,
    deliveryDate,
    deliverySlot: deliverySlot || '10:00 AM - 1:00 PM',
    status: 'confirmed',
    tracking: [
      { status: 'confirmed', time: new Date().toISOString(), message: 'Order confirmed' }
    ],
    createdAt: new Date().toISOString()
  };

  store.orders.push(order);
  saveStore();

  // TODO: Send Email / SMS notification here
  // sendEmail(req.user.email, 'Order Confirmed', `Your order ${order.id} is confirmed`);
  // sendSMS(shippingAddress.phone, `Order confirmed. Delivery on ${deliveryDate}`);

  res.status(201).json({ success: true, message: 'Order placed successfully', order });
});

// Get my orders
router.get('/my', protect, (req, res) => {
  const store = getStore();
  const orders = store.orders
    .filter(o => o.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ success: true, orders });
});

// Get single order with tracking
router.get('/:id', protect, (req, res) => {
  const store = getStore();
  const order = store.orders.find(o => o.id === req.params.id && o.userId === req.user.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
  res.json({ success: true, order });
});

// Update tracking (admin)
router.post('/:id/track', protect, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });

  const { status, message } = req.body;
  const store = getStore();
  const order = store.orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

  order.status = status;
  order.tracking.push({
    status,
    message: message || status,
    time: new Date().toISOString()
  });
  saveStore();

  res.json({ success: true, order });
});

module.exports = router;