const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

// Multer config for prescriptions
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/prescriptions'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// GET user orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('pharmacy').populate('items.medicine');
    res.json(orders);
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
});

// POST create order
router.post('/', auth, upload.single('prescription'), async (req, res) => {
  try {
    const { pharmacyId, items } = req.body;
    if (!pharmacyId || !items) return res.status(400).json({ msg: 'pharmacyId and items required' });

    const parsedItems = JSON.parse(items); // items is JSON string from frontend
    const total = parsedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const prescriptionPath = req.file ? req.file.path : null;

    const order = new Order({
      user: req.user._id,
      pharmacy: pharmacyId,
      items: parsedItems,
      total,
      prescriptionPath,
      status: prescriptionPath ? 'pending_verification' : 'confirmed'
    });

    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
