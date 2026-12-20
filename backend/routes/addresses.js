const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { getStore, saveStore } = require('../models/store');
const { protect } = require('../middleware/auth');

// Get my addresses
router.get('/', protect, (req, res) => {
  const store = getStore();
  const addresses = store.addresses.filter(a => a.userId === req.user.id);
  res.json({ success: true, addresses });
});

// Add address
router.post('/', protect, (req, res) => {
  const { fullName, phone, street, city, pincode, isDefault } = req.body;
  if (!fullName || !phone || !street || !city || !pincode) {
    return res.status(400).json({ success: false, message: 'All address fields required' });
  }

  const store = getStore();

  if (isDefault) {
    store.addresses.forEach(a => {
      if (a.userId === req.user.id) a.isDefault = false;
    });
  }

  const address = {
    id: uuidv4(),
    userId: req.user.id,
    fullName,
    phone,
    street,
    city,
    pincode,
    isDefault: !!isDefault,
    createdAt: new Date().toISOString()
  };

  store.addresses.push(address);
  saveStore();

  res.status(201).json({ success: true, address });
});

// Delete address
router.delete('/:id', protect, (req, res) => {
  const store = getStore();
  const index = store.addresses.findIndex(a => a.id === req.params.id && a.userId === req.user.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Address not found' });

  store.addresses.splice(index, 1);
  saveStore();
  res.json({ success: true, message: 'Address deleted' });
});

module.exports = router;