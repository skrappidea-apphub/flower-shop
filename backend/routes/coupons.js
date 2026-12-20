const express = require('express');
const router = express.Router();
const { getStore } = require('../models/store');

// Validate coupon
router.post('/validate', (req, res) => {
  const { code, amount } = req.body;
  const store = getStore();
  const coupon = store.coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.active);

  if (!coupon) {
    return res.status(400).json({ success: false, message: 'Invalid coupon code' });
  }

  if (amount < coupon.minAmount) {
    return res.status(400).json({ success: false, message: `Minimum order ₹${coupon.minAmount} required` });
  }

  let discount = 0;
  if (coupon.type === 'percent') {
    discount = Math.round((amount * coupon.discount) / 100);
  } else {
    discount = coupon.discount;
  }

  res.json({
    success: true,
    coupon: coupon.code,
    discount,
    finalAmount: amount - discount
  });
});

// Get all active coupons
router.get('/', (req, res) => {
  const store = getStore();
  const coupons = store.coupons.filter(c => c.active);
  res.json({ success: true, coupons });
});

module.exports = router;