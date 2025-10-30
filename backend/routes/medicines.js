const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');
const Pharmacy = require('../models/Pharmacy');

// GET medicines (search by name, simple)
router.get('/', async (req, res) => {
  const { name } = req.query;
  try {
    const q = name ? { name: new RegExp(name, 'i') } : {};
    const meds = await Medicine.find(q).limit(50);
    res.json(meds);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/medicines/search
// body: { name, lat, lon, radius }
router.post('/search', async (req, res) => {
  try {
    const { name, lat, lon, radius = 5000 } = req.body;
    if (!name || !lat || !lon) return res.status(400).json({ msg: 'name, lat and lon are required' });

    const med = await Medicine.findOne({ name: new RegExp(name, 'i') });
    if (!med) return res.json([]);

    const pharmacies = await Pharmacy.find({
      location: { $nearSphere: { $geometry: { type: 'Point', coordinates: [parseFloat(lon), parseFloat(lat)] }, $maxDistance: parseInt(radius) } },
      inventory: { $elemMatch: { medicine: med._id, stock: { $gt: 0 } } }
    }).limit(100).populate('inventory.medicine');

    // transform result to front-friendly shape
    const result = pharmacies.map(p => {
      const inv = p.inventory.find(i => i.medicine._id.toString() === med._id.toString());
      return {
        _id: p._id,
        name: p.name,
        address: p.address,
        contact: p.contact,
        coordinates: p.location.coordinates,
        price: inv ? inv.price : null,
        stock: inv ? inv.stock : 0,
        imageUrl: p.imageUrl || null
      };
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;