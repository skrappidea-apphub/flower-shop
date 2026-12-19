const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getStore, saveStore } = require('../models/store');
const { protect } = require('../middleware/auth');

// Middleware: only farmers
const farmerOnly = (req, res, next) => {
  if (req.user && req.user.role === 'farmer') {
    next();
  } else {
    return res.status(403).json({ success: false, message: 'Farmer access required' });
  }
};

// Get my products (farmer's stock)
router.get('/my-products', protect, farmerOnly, (req, res) => {
  const store = getStore();
  const products = store.products.filter(p => p.farmerId === req.user.id);
  res.json({ success: true, products });
});

// Upload / Add new stock
router.post('/upload-stock', protect, farmerOnly, (req, res) => {
  const { name, category, price, image, description, stock, tags } = req.body;

  if (!name || !price || !stock) {
    return res.status(400).json({ success: false, message: 'Name, price and stock are required' });
  }

  const store = getStore();
  const farmer = store.users.find(u => u.id === req.user.id);

  const product = {
    id: uuidv4(),
    name,
    category: category || 'Mixed',
    price: Number(price),
    image: image || 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500',
    description: description || `Fresh stock from ${farmer?.farmName || farmer?.name}`,
    stock: Number(stock),
    tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : ['fresh', 'farmer'],
    farmerId: req.user.id,
    farmerName: farmer?.name || 'Farmer',
    farmName: farmer?.farmName || '',
    uploadedAt: new Date().toISOString()
  };

  store.products.push(product);

  // Create alert for shop owner / admin
  const alert = {
    id: uuidv4(),
    type: 'new_stock',
    message: `New stock uploaded by ${farmer?.name}: ${name} (${stock} units) at ₹${price}`,
    productId: product.id,
    farmerId: req.user.id,
    farmerName: farmer?.name,
    farmName: farmer?.farmName,
    phone: farmer?.phone,
    createdAt: new Date().toISOString(),
    read: false
  };

  store.alerts.push(alert);
  saveStore();

  // In real app: here you would send SMS / Push / Email to admin's mobile
  // Example: sendSMS(adminPhone, alert.message);
  // Or trigger web push to all subscribed devices

  res.status(201).json({
    success: true,
    message: 'Stock uploaded successfully. Alert sent to shop owner.',
    product,
    alert
  });
});

// Update stock quantity
router.put('/stock/:id', protect, farmerOnly, (req, res) => {
  const { stock, price } = req.body;
  const store = getStore();
  const product = store.products.find(p => p.id === req.params.id && p.farmerId === req.user.id);

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found or not yours' });
  }

  if (stock !== undefined) product.stock = Number(stock);
  if (price !== undefined) product.price = Number(price);

  const alert = {
    id: uuidv4(),
    type: 'stock_update',
    message: `Stock updated by ${req.user.name}: ${product.name} → ${product.stock} units`,
    productId: product.id,
    farmerId: req.user.id,
    createdAt: new Date().toISOString(),
    read: false
  };
  store.alerts.push(alert);
  saveStore();

  res.json({ success: true, message: 'Stock updated. Alert generated.', product, alert });
});

// Save push subscription (for mobile alerts)
router.post('/subscribe-push', protect, (req, res) => {
  const { subscription } = req.body;
  if (!subscription) return res.status(400).json({ success: false, message: 'Subscription required' });

  const store = getStore();
  // Remove old subscription for this user if any
  store.pushSubscriptions = store.pushSubscriptions.filter(s => s.userId !== req.user.id);
  store.pushSubscriptions.push({
    userId: req.user.id,
    role: req.user.role,
    subscription,
    createdAt: new Date().toISOString()
  });
  saveStore();

  res.json({ success: true, message: 'Push subscription saved. You will receive mobile alerts.' });
});

// Get my alerts (for admin / shop owner)
router.get('/alerts', protect, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Only admin can view all alerts' });
  }
  const store = getStore();
  const alerts = [...store.alerts].reverse();
  res.json({ success: true, alerts });
});

module.exports = router;