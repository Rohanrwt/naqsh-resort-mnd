const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');
const Room = require('./models/Room');
const { PRICING } = require('./config/pricing');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI);

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data (be careful in production!)
    await Admin.deleteMany();
    await Room.deleteMany();
    console.log('Cleared existing data');

    // Create admin user
    const admin = await Admin.create({
      name: 'Rohan Admin',
      email: process.env.ADMIN_EMAIL || 'admin@naqshresort.com',
      password: process.env.ADMIN_PASSWORD || 'NaqshAdmin@2024',
      role: 'admin'
    });
    console.log(`✅ Admin created: ${admin.email}`);

    // Create rooms
    const roomsToCreate = [];
    
    // 4 Deluxe Garden rooms
    for (let i = 1; i <= 4; i++) {
      roomsToCreate.push({
        roomNumber: `DG${i.toString().padStart(2, '0')}`,
        category: 'deluxe_garden',
        name: PRICING.rooms.deluxe_garden.name,
        type: PRICING.rooms.deluxe_garden.type,
        capacity: PRICING.rooms.deluxe_garden.capacity,
        description: PRICING.rooms.deluxe_garden.description,
        amenities: PRICING.rooms.deluxe_garden.amenities,
        floor: i <= 2 ? 1 : 2
      });
    }

    // 4 Family/Group rooms
    for (let i = 1; i <= 4; i++) {
      roomsToCreate.push({
        roomNumber: `FG${i.toString().padStart(2, '0')}`,
        category: 'family_group',
        name: PRICING.rooms.family_group.name,
        type: PRICING.rooms.family_group.type,
        capacity: PRICING.rooms.family_group.capacity,
        description: PRICING.rooms.family_group.description,
        amenities: PRICING.rooms.family_group.amenities,
        floor: i <= 2 ? 1 : 2
      });
    }

    // 4 Premium Valley rooms
    for (let i = 1; i <= 4; i++) {
      roomsToCreate.push({
        roomNumber: `PV${i.toString().padStart(2, '0')}`,
        category: 'premium_valley',
        name: PRICING.rooms.premium_valley.name,
        type: PRICING.rooms.premium_valley.type,
        capacity: PRICING.rooms.premium_valley.capacity,
        description: PRICING.rooms.premium_valley.description,
        amenities: PRICING.rooms.premium_valley.amenities,
        floor: 2
      });
    }

    const rooms = await Room.insertMany(roomsToCreate);
    console.log(`✅ ${rooms.length} rooms created`);

    console.log('');
    console.log('🎉 Database seeding complete!');
    console.log('');
    console.log('Admin Login:');
    console.log(`  Email: ${admin.email}`);
    console.log(`  Password: ${process.env.ADMIN_PASSWORD || 'NaqshAdmin@2024'}`);
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
