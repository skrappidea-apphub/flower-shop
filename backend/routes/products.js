const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getStore, saveStore } = require('../models/store');
const { protect } = require('../middleware/auth');

// Get all products with advanced filters
router.get('/', (req, res) => {
  const store = getStore();
  let products = [...store.products];

  const { category, search, minPrice, maxPrice, color, occasion, sort } = req.query;

  if (category && category !== 'All') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.toLowerCase().includes(q)) ||
      (p.occasion || '').toLowerCase().includes(q)
    );
  }

  if (minPrice) products = products.filter(p => p.price >= Number(minPrice));
  if (maxPrice) products = products.filter(p => p.price <= Number(maxPrice));
  if (color) products = products.filter(p => (p.color || '').toLowerCase() === color.toLowerCase());
  if (occasion) products = products.filter(p => (p.occasion || '').toLowerCase().includes(occasion.toLowerCase()));

  if (sort === 'price_asc') products.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') products.sort((a, b) => b.price - a.price);
  if (sort === 'newest') products.sort((a, b) => new Date(b.uploadedAt || 0) - new Date(a.uploadedAt || 0));

  res.json({ success: true, count: products.length, products });
});

// Get single product with reviews
router.get('/:id', (req, res) => {
  const store = getStore();
  const product = store.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  const reviews = store.reviews.filter(r => r.productId === product.id);
  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  res.json({
    success: true,
    product: { ...product, reviews, avgRating, reviewCount: reviews.length }
  });
});

// Add review
router.post('/:id/reviews', protect, (req, res) => {
  const { rating, comment } = req.body;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: 'Rating 1-5 required' });
  }

  const store = getStore();
  const product = store.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  const review = {
    id: uuidv4(),
    productId: product.id,
    userId: req.user.id,
    userName: req.user.name,
    rating: Number(rating),
    comment: comment || '',
    createdAt: new Date().toISOString()
  };

  store.reviews.push(review);
  saveStore();

  res.status(201).json({ success: true, review });
});

// Get categories + filter options
router.get('/meta/filters', (req, res) => {
  const store = getStore();
  const categories = [...new Set(store.products.map(p => p.category))];
  const colors = [...new Set(store.products.map(p => p.color).filter(Boolean))];
  const occasions = [...new Set(store.products.map(p => p.occasion).filter(Boolean))];

  res.json({
    success: true,
    categories: ['All', ...categories],
    colors,
    occasions,
    priceRange: {
      min: Math.min(...store.products.map(p => p.price)),
      max: Math.max(...store.products.map(p => p.price))
    }
  });
});

module.exports = router;