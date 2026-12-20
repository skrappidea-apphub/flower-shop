const express = require('express');
const router = express.Router();
const { getStore } = require('../models/store');
const { protect, adminOnly } = require('../middleware/auth');

// Low stock products
router.get('/low-stock', protect, (req, res) => {
  const store = getStore();
  const threshold = 10;
  let products = store.products.filter(p => p.stock <= threshold);

  if (req.user.role === 'farmer') {
    products = products.filter(p => p.farmerId === req.user.id);
  }

  res.json({ success: true, products, threshold });
});

// Admin Analytics
router.get('/analytics', protect, adminOnly, (req, res) => {
  const store = getStore();
  const orders = store.orders;

  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const totalOrders = orders.length;

  const productSales = {};
  orders.forEach(order => {
    order.items?.forEach(item => {
      productSales[item.name] = (productSales[item.name] || 0) + item.quantity;
    });
  });

  const topProducts = Object.entries(productSales)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  const statusCount = {};
  orders.forEach(o => {
    statusCount[o.status] = (statusCount[o.status] || 0) + 1;
  });

  res.json({
    success: true,
    analytics: {
      totalRevenue,
      totalOrders,
      averageOrderValue: totalOrders ? Math.round(totalRevenue / totalOrders) : 0,
      topProducts,
      statusCount,
      lowStockCount: store.products.filter(p => p.stock <= 10).length
    }
  });
});

module.exports = router;