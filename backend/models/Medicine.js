const mongoose = require('mongoose');
const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  brand: String,
  description: String,
  requiresPrescription: { type: Boolean, default: false },
  imageUrl: String
}, { timestamps: true });
module.exports = mongoose.model('Medicine', medicineSchema);