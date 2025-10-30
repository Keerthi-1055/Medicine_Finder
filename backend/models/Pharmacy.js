const mongoose = require('mongoose');
const pharmacySchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  contact: String,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [lon, lat]
  },
  inventory: [{
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
    stock: { type: Number, default: 0 },
    price: { type: Number, default: 0 }
  }],
  imageUrl: String
}, { timestamps: true });

pharmacySchema.index({ location: '2dsphere' });
module.exports = mongoose.model('Pharmacy', pharmacySchema);