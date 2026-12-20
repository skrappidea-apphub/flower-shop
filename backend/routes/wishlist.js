const express = require('express');
const router = express.Router();
const { getStore, saveStore } = require('../models/store');
const { protect } = require('../middleware/auth');

// Get my wishlist
router.get('/', protect, (req, res) => {
  const store = getStore();
  let wishlist = store.wishlists.find(w => w.userId === req.user.id);
  if (!wishlist) {
    wishlist = { userId: req.user.id, productIds: [] };
    store.wishlists.push(wishlist);
    saveStore();
  }

  const products = store.products.filter(p => wishlist.productIds.includes(p.id));
  res.json({ success: true, products });
});

// Add to wishlist
router.post('/:productId', protect, (req, res) => {
  const store = getStore();
  let wishlist = store.wishlists.find(w => w.userId === req.user.id);
  if (!wishlist) {
    wishlist = { userId: req.user.id, productIds: [] };
    store.wishlists.push(wishlist);
  }

  if (!wishlist.productIds.includes(req.params.productId)) {
    wishlist.productIds.push(req.params.productId);
    saveStore();
  }

  res.json({ success: true, message: 'Added to wishlist' });
});

// Remove from wishlist
router.delete('/:productId', protect, (req, res) => {
  const store = getStore();
  const wishlist = store.wishlists.find(w => w.userId === req.user.id);
  if (wishlist) {
    wishlist.productIds = wishlist.productIds.filter(id => id !== req.params.productId);
    saveStore();
  }
  res.json({ success: true, message: 'Removed from wishlist' });
});

module.exports = router;