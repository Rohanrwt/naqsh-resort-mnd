const Admin = require('../models/Admin');
const Room = require('../models/Room');
const BlockedDate = require('../models/BlockedDate');
const { PRICING } = require('../config/pricing');

// @desc    Admin login
// @route   POST /api/admin/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    const admin = await Admin.findOne({ email }).select('+password');

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const isMatch = await admin.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    if (!admin.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    const token = admin.getSignedJwtToken();

    res.status(200).json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get current admin
// @route   GET /api/admin/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id);
    
    res.status(200).json({
      success: true,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Block dates
// @route   POST /api/admin/block-dates
// @access  Private/Admin
exports.blockDates = async (req, res) => {
  try {
    const { dates, blockType, roomId, reason } = req.body;

    if (!dates || !Array.isArray(dates) || dates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide dates to block'
      });
    }

    const blockedDates = [];

    for (const date of dates) {
      const existingBlock = await BlockedDate.findOne({
        date: new Date(date),
        blockType: blockType || 'full',
        room: roomId || null
      });

      if (!existingBlock) {
        const blocked = await BlockedDate.create({
          date: new Date(date),
          blockType: blockType || 'full',
          room: roomId || null,
          reason: reason || 'Blocked by admin',
          blockedBy: req.admin.name
        });
        blockedDates.push(blocked);
      }
    }

    res.status(201).json({
      success: true,
      message: `${blockedDates.length} date(s) blocked successfully`,
      blockedDates
    });
  } catch (error) {
    console.error('Block dates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Unblock dates
// @route   DELETE /api/admin/block-dates
// @access  Private/Admin
exports.unblockDates = async (req, res) => {
  try {
    const { dates, blockType, roomId } = req.body;

    if (!dates || !Array.isArray(dates) || dates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide dates to unblock'
      });
    }

    const query = {
      date: { $in: dates.map(d => new Date(d)) }
    };

    if (blockType) {
      query.blockType = blockType;
    }

    if (roomId) {
      query.room = roomId;
    }

    const result = await BlockedDate.deleteMany(query);

    res.status(200).json({
      success: true,
      message: `${result.deletedCount} date(s) unblocked successfully`
    });
  } catch (error) {
    console.error('Unblock dates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all rooms
// @route   GET /api/admin/rooms
// @access  Private/Admin
exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ roomNumber: 1 });

    res.status(200).json({
      success: true,
      count: rooms.length,
      rooms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Initialize rooms (one-time setup)
// @route   POST /api/admin/init-rooms
// @access  Private/Admin
exports.initializeRooms = async (req, res) => {
  try {
    const existingRooms = await Room.countDocuments();
    
    if (existingRooms > 0) {
      return res.status(400).json({
        success: false,
        message: 'Rooms already initialized'
      });
    }

    const roomsToCreate = [];
    
    // Create rooms based on pricing config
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

    res.status(201).json({
      success: true,
      message: `${rooms.length} rooms initialized successfully`,
      rooms
    });
  } catch (error) {
    console.error('Initialize rooms error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res) => {
  try {
    const Booking = require('../models/Booking');
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    // Today's check-ins
    const todayCheckIns = await Booking.countDocuments({
      checkIn: { $gte: today, $lt: tomorrow },
      bookingStatus: { $in: ['confirmed', 'pending'] }
    });

    // Today's check-outs
    const todayCheckOuts = await Booking.countDocuments({
      checkOut: { $gte: today, $lt: tomorrow },
      bookingStatus: { $in: ['confirmed', 'completed'] }
    });

    // Current occupancy (guests staying today)
    const currentOccupancy = await Booking.countDocuments({
      checkIn: { $lte: today },
      checkOut: { $gt: today },
      bookingStatus: 'confirmed'
    });

    // Pending bookings
    const pendingBookings = await Booking.countDocuments({
      bookingStatus: 'pending'
    });

    // Monthly revenue
    const monthlyBookings = await Booking.find({
      createdAt: { $gte: startOfMonth, $lte: endOfMonth },
      bookingStatus: { $nin: ['cancelled'] }
    });

    const monthlyRevenue = monthlyBookings.reduce((sum, b) => sum + b.totalAmount, 0);
    const monthlyCollected = monthlyBookings.reduce((sum, b) => sum + b.advanceAmount, 0);

    // Upcoming bookings (next 7 days)
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    const upcomingBookings = await Booking.find({
      checkIn: { $gte: today, $lte: nextWeek },
      bookingStatus: { $in: ['confirmed', 'pending'] }
    })
    .populate('room', 'roomNumber name')
    .sort({ checkIn: 1 })
    .limit(10);

    res.status(200).json({
      success: true,
      stats: {
        todayCheckIns,
        todayCheckOuts,
        currentOccupancy,
        pendingBookings,
        monthlyRevenue,
        monthlyCollected,
        totalRooms: 12
      },
      upcomingBookings
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
