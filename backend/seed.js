require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Medicine = require('./models/Medicine');
const Pharmacy = require('./models/Pharmacy');

async function run() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Medicine.deleteMany({});
    await Pharmacy.deleteMany({});

    // -------------------------
    // Create Users
    // -------------------------
    const hashedPassword = await bcrypt.hash('123456', 10);

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });

    const user = await User.create({
      name: 'Test User',
      email: 'user@example.com',
      password: hashedPassword,
      role: 'user'
    });

    console.log('Users created');

    // -------------------------
    // Create Medicines
    // -------------------------
    const med1 = await Medicine.create({
      name: 'Paracetamol',
      brand: 'Acme',
      description: 'Pain reliever',
      requiresPrescription: false,
      imageUrl: '/assets/medicine.png'
    });

    const med2 = await Medicine.create({
      name: 'Amoxicillin',
      brand: 'PharmaCo',
      description: 'Antibiotic',
      requiresPrescription: true,
      imageUrl: '/assets/medicine.png'
    });

    const med3 = await Medicine.create({
      name: 'Cetirizine',
      brand: 'Allergex',
      description: 'Anti-allergy',
      requiresPrescription: false,
      imageUrl: '/assets/medicine.png'
    });

    console.log('Medicines created');

    // -------------------------
    // Create Pharmacies
    // -------------------------
    const pharmacy1 = await Pharmacy.create({
      name: 'Health Pharmacy',
      address: '1 Main St, Central',
      contact: '9999999999',
      location: { type: 'Point', coordinates: [77.5946, 12.9716] }, // Bengaluru
      inventory: [
        { medicine: med1._id, stock: 100, price: 10 },
        { medicine: med2._id, stock: 20, price: 50 }
      ],
      imageUrl: '/assets/pharmacy.jpg'
    });

    const pharmacy2 = await Pharmacy.create({
      name: 'City Pharmacy',
      address: '2 Market Rd',
      contact: '8888888888',
      location: { type: 'Point', coordinates: [78.4867, 17.3850] }, // Hyderabad
      inventory: [
        { medicine: med1._id, stock: 50, price: 12 },
        { medicine: med3._id, stock: 40, price: 18 }
      ],
      imageUrl: '/assets/pharmacy.jpg'
    });

    console.log('Pharmacies created');

    console.log('✅ Seed completed successfully');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
