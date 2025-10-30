const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pharmacy: { type: mongoose.Schema.Types.ObjectId, ref: 'Pharmacy', required: true },
  items: [{
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
    qty: Number,
    price: Number
  }],
  total: Number,
  prescriptionPath: String,
  status: { type: String, enum: ['pending', 'pending_verification', 'confirmed', 'out_for_delivery', 'delivered', 'cancelled'], default: 'pending' }
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);