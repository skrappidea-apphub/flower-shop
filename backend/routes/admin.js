const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getStore, saveStore } = require('../models/store');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes protected
router.use(protect, adminOnly);

// Get all orders
router.get('/orders', (req, res) => {
  const store = getStore();
  const orders = [...store.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ success: true, orders });
});

// Update order status
router.put('/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const store = getStore();
  const order = store.orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

  order.status = status;
  saveStore();
  res.json({ success: true, order });
});

// Add product
router.post('/products', (req, res) => {
  const { name, category, price, image, description, stock, tags } = req.body;
  if (!name || !price) return res.status(400).json({ success: false, message: 'Name and price required' });

  const store = getStore();
  const product = {
    id: uuidv4(),
    name,
    category: category || 'Mixed',
    price: Number(price),
    image: image || 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500',
    description: description || '',
    stock: Number(stock) || 10,
    tags: tags ? tags.split(',').map(t => t.trim()) : []
  };

  store.products.push(product);
  saveStore();
  res.status(201).json({ success: true, product });
});

// Update product
router.put('/products/:id', (req, res) => {
  const store = getStore();
  const product = store.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  Object.assign(product, req.body);
  if (req.body.price) product.price = Number(req.body.price);
  if (req.body.stock) product.stock = Number(req.body.stock);
  if (req.body.tags && typeof req.body.tags === 'string') {
    product.tags = req.body.tags.split(',').map(t => t.trim());
  }

  saveStore();
  res.json({ success: true, product });
});

// Delete product
router.delete('/products/:id', (req, res) => {
  const store = getStore();
  const index = store.products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Product not found' });

  store.products.splice(index, 1);
  saveStore();
  res.json({ success: true, message: 'Product deleted' });
});

// Get all users
router.get('/users', (req, res) => {
  const store = getStore();
  const users = store.users.map(({ password, ...u }) => u);
  res.json({ success: true, users });
});

module.exports = router;