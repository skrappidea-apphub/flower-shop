const express = require('express');
const router = express.Router();
const { getStore } = require('../models/store');

// Get all products (with optional filters)
router.get('/', (req, res) => {
  const store = getStore();
  let products = [...store.products];

  const { category, search, minPrice, maxPrice } = req.query;

  if (category && category !== 'All') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (minPrice) products = products.filter(p => p.price >= Number(minPrice));
  if (maxPrice) products = products.filter(p => p.price <= Number(maxPrice));

  res.json({ success: true, count: products.length, products });
});

// Get single product
router.get('/:id', (req, res) => {
  const store = getStore();
  const product = store.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, product });
});

// Get categories
router.get('/meta/categories', (req, res) => {
  const store = getStore();
  const categories = [...new Set(store.products.map(p => p.category))];
  res.json({ success: true, categories: ['All', ...categories] });
});

module.exports = router;