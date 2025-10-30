const express = require('express');
const router = express.Router();
const Pharmacy = require('../models/Pharmacy');

// ✅ GET all pharmacies
router.get('/', async (req, res) => {
  try {
    const pharmacies = await Pharmacy.find();
    res.json(pharmacies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET nearby pharmacies (with location filtering in future)
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng } = req.query;

    // For now, return all pharmacies.
    // Later, we can add geospatial queries with MongoDB.
    const pharmacies = await Pharmacy.find();
    res.json(pharmacies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
