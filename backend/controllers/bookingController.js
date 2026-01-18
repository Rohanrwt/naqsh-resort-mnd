const Booking = require('../models/Booking');
const Room = require('../models/Room');
const BlockedDate = require('../models/BlockedDate');
const { calculateRoomPrice, calculateGroupPrice, PRICING } = require('../config/pricing');

// @desc    Check availability for dates
// @route   POST /api/bookings/check-availability
// @access  Public
exports.checkAvailability = async (req, res) => {
  try {
    const { checkIn, checkOut, bookingType } = req.body;

    if (!checkIn || !checkOut) {
      return res.status(400).json({
        success: false,
        message: 'Please provide check-in and check-out dates'
      });
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // Validate dates
    if (checkInDate >= checkOutDate) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be after check-in date'
      });
    }

    if (checkInDate < new Date().setHours(0, 0, 0, 0)) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date cannot be in the past'
      });
    }

    // Check for blocked dates
    const blockedDates = await BlockedDate.getBlockedDatesInRange(checkIn, checkOut);
    const fullBlockedDates = blockedDates.filter(b => b.blockType === 'full');
    
    if (fullBlockedDates.length > 0) {
      return res.status(200).json({
        success: true,
        available: false,
        message: 'Some dates are not available for booking',
        blockedDates: fullBlockedDates.map(b => b.date)
      });
    }

    // Check if group booking exists for these dates
    const hasGroupBooking = await Booking.hasGroupBooking(checkIn, checkOut);

    if (bookingType === 'group') {
      // For group booking, check if any room bookings exist
      const hasRoomBookings = await Booking.hasRoomBookings(checkIn, checkOut);
      
      if (hasRoomBookings || hasGroupBooking) {
        return res.status(200).json({
          success: true,
          available: false,
          message: hasGroupBooking 
            ? 'A group booking already exists for these dates' 
            : 'Room bookings exist for these dates. Group booking not available.',
          bookingType: 'group'
        });
      }

      // Group booking is available
      const pricing = calculateGroupPrice(checkIn, checkOut);
      
      return res.status(200).json({
        success: true,
        available: true,
        bookingType: 'group',
        pricing,
        inclusions: PRICING.groupTrip.inclusions
      });
    }

    // For room bookings
    if (hasGroupBooking) {
      return res.status(200).json({
        success: true,
        available: false,
        message: 'A group booking exists for these dates. No rooms available.',
        bookingType: 'room'
      });
    }

    // Get available rooms
    const availableRooms = await Booking.getAvailableRooms(checkIn, checkOut, Room);
    
    // Calculate prices for each available room
    const roomsWithPricing = availableRooms.map(room => {
      const roomOnlyPrice = calculateRoomPrice(room.category, 'roomOnly', checkIn, checkOut);
      const mapaiPrice = calculateRoomPrice(room.category, 'mapai', checkIn, checkOut);
      
      return {
        roomId: room._id,
        roomNumber: room.roomNumber,
        category: room.category,
        name: room.name,
        type: room.type,
        capacity: room.capacity,
        description: room.description,
        amenities: room.amenities,
        pricing: {
          roomOnly: roomOnlyPrice,
          mapai: mapaiPrice
        }
      };
    });

    // Group by category for frontend display
    const roomsByCategory = {};
    roomsWithPricing.forEach(room => {
      if (!roomsByCategory[room.category]) {
        roomsByCategory[room.category] = {
          category: room.category,
          name: room.name,
          type: room.type,
          capacity: room.capacity,
          description: room.description,
          amenities: room.amenities,
          availableCount: 0,
          rooms: [],
          pricing: room.pricing
        };
      }
      roomsByCategory[room.category].availableCount++;
      roomsByCategory[room.category].rooms.push({
        roomId: room.roomId,
        roomNumber: room.roomNumber
      });
    });

    // Calculate scarcity indicator (for conversion psychology)
    const totalRooms = 12;
    const bookedRooms = totalRooms - availableRooms.length;
    const occupancyRate = (bookedRooms / totalRooms) * 100;
    
    let scarcityMessage = null;
    if (occupancyRate >= 70) {
      scarcityMessage = `Only ${availableRooms.length} rooms left for your dates`;
    }

    // Check if weekend
    const checkInDay = checkInDate.getDay();
    const isWeekendBooking = checkInDay === 5 || checkInDay === 6;

    return res.status(200).json({
      success: true,
      available: availableRooms.length > 0,
      bookingType: 'room',
      totalAvailable: availableRooms.length,
      roomsByCategory: Object.values(roomsByCategory),
      scarcityMessage,
      isWeekendBooking,
      groupBookingAvailable: availableRooms.length === 12 // Only if all rooms free
    });

  } catch (error) {
    console.error('Check availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while checking availability'
    });
  }
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Public
exports.createBooking = async (req, res) => {
  try {
    const {
      bookingType,
      roomId,
      checkIn,
      checkOut,
      guests,
      guestDetails,
      mealPlan,
      specialRequests,
      source
    } = req.body;

    // Validate required fields
    if (!bookingType || !checkIn || !checkOut || !guests || !guestDetails) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    if (!guestDetails.name || !guestDetails.phone) {
      return res.status(400).json({
        success: false,
        message: 'Guest name and phone are required'
      });
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // Check for group booking conflicts
    const hasGroupBooking = await Booking.hasGroupBooking(checkIn, checkOut);
    
    if (bookingType === 'room' && hasGroupBooking) {
      return res.status(400).json({
        success: false,
        message: 'Cannot book room - group booking exists for these dates'
      });
    }

    if (bookingType === 'group') {
      // Validate guest count for group
      if (guests > 30) {
        return res.status(400).json({
          success: false,
          message: 'Group booking maximum capacity is 30 guests'
        });
      }

      // Check if any bookings exist
      const hasRoomBookings = await Booking.hasRoomBookings(checkIn, checkOut);
      if (hasRoomBookings || hasGroupBooking) {
        return res.status(400).json({
          success: false,
          message: 'Cannot create group booking - existing bookings for these dates'
        });
      }

      // Calculate group pricing
      const pricing = calculateGroupPrice(checkIn, checkOut);

      const booking = await Booking.create({
        bookingType: 'group',
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests,
        guestDetails,
        totalAmount: pricing.totalPrice,
        priceBreakdown: [{ 
          date: checkInDate, 
          isWeekend: false, 
          price: pricing.totalPrice 
        }],
        specialRequests,
        source: source || 'website',
        createdBy: req.admin ? 'admin' : 'guest'
      });

      return res.status(201).json({
        success: true,
        message: 'Group booking created successfully',
        booking: {
          bookingId: booking.bookingId,
          bookingType: booking.bookingType,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          guests: booking.guests,
          totalAmount: booking.totalAmount,
          bookingStatus: booking.bookingStatus,
          paymentStatus: booking.paymentStatus
        }
      });
    }

    // Room booking
    if (!roomId) {
      return res.status(400).json({
        success: false,
        message: 'Please select a room'
      });
    }

    // Verify room exists
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    // Check room availability
    const hasConflict = await Booking.hasConflict(checkIn, checkOut, roomId);
    if (hasConflict) {
      return res.status(400).json({
        success: false,
        message: 'Room is not available for selected dates'
      });
    }

    // Validate guest count against room capacity
    if (guests > room.capacity) {
      return res.status(400).json({
        success: false,
        message: `Room capacity is ${room.capacity} guests`
      });
    }

    // Calculate pricing
    const selectedMealPlan = mealPlan || 'roomOnly';
    const pricing = calculateRoomPrice(room.category, selectedMealPlan, checkIn, checkOut);

    const booking = await Booking.create({
      bookingType: 'room',
      room: roomId,
      roomCategory: room.category,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      guestDetails,
      mealPlan: selectedMealPlan,
      totalAmount: pricing.totalPrice,
      priceBreakdown: pricing.breakdown,
      specialRequests,
      source: source || 'website',
      createdBy: req.admin ? 'admin' : 'guest'
    });

    await booking.populate('room', 'roomNumber name category');

    return res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: {
        bookingId: booking.bookingId,
        bookingType: booking.bookingType,
        room: booking.room,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: booking.guests,
        mealPlan: booking.mealPlan,
        totalAmount: booking.totalAmount,
        bookingStatus: booking.bookingStatus,
        paymentStatus: booking.paymentStatus,
        nights: pricing.nights
      }
    });

  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating booking'
    });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Public (with booking ID) / Private (all details)
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ 
      $or: [
        { _id: req.params.id },
        { bookingId: req.params.id }
      ]
    }).populate('room', 'roomNumber name category');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res) => {
  try {
    const { status, type, startDate, endDate, page = 1, limit = 20 } = req.query;

    const query = {};

    if (status) {
      query.bookingStatus = status;
    }

    if (type) {
      query.bookingType = type;
    }

    if (startDate && endDate) {
      query.$or = [
        {
          checkIn: { $gte: new Date(startDate), $lte: new Date(endDate) }
        },
        {
          checkOut: { $gte: new Date(startDate), $lte: new Date(endDate) }
        }
      ];
    }

    const skip = (page - 1) * limit;

    const bookings = await Booking.find(query)
      .populate('room', 'roomNumber name category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(query);

    res.status(200).json({
      success: true,
      count: bookings.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      bookings
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update booking status (Admin)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
exports.updateBookingStatus = async (req, res) => {
  try {
    const { bookingStatus, paymentStatus, advanceAmount, adminNotes } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (bookingStatus) {
      booking.bookingStatus = bookingStatus;
      
      if (bookingStatus === 'cancelled') {
        booking.cancelledAt = new Date();
        booking.cancellationReason = req.body.cancellationReason || '';
      }
    }

    if (paymentStatus) {
      booking.paymentStatus = paymentStatus;
    }

    if (advanceAmount !== undefined) {
      booking.advanceAmount = advanceAmount;
      booking.balanceDue = booking.totalAmount - advanceAmount;
      
      if (advanceAmount >= booking.totalAmount) {
        booking.paymentStatus = 'fully_paid';
      } else if (advanceAmount > 0) {
        booking.paymentStatus = 'advance_paid';
      }
    }

    if (adminNotes) {
      booking.adminNotes = adminNotes;
    }

    await booking.save();
    await booking.populate('room', 'roomNumber name category');

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      booking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get calendar data for admin
// @route   GET /api/bookings/calendar
// @access  Private/Admin
exports.getCalendarData = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    // Get all bookings for the month
    const bookings = await Booking.find({
      bookingStatus: { $nin: ['cancelled'] },
      $or: [
        { checkIn: { $gte: startDate, $lte: endDate } },
        { checkOut: { $gte: startDate, $lte: endDate } },
        { 
          checkIn: { $lte: startDate },
          checkOut: { $gte: endDate }
        }
      ]
    }).populate('room', 'roomNumber name category');

    // Get blocked dates
    const blockedDates = await BlockedDate.getBlockedDatesInRange(startDate, endDate);

    // Get all rooms
    const rooms = await Room.find({ isActive: true }).sort({ roomNumber: 1 });

    res.status(200).json({
      success: true,
      month,
      year,
      bookings,
      blockedDates,
      rooms
    });
  } catch (error) {
    console.error('Get calendar error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get pricing information
// @route   GET /api/bookings/pricing
// @access  Public
exports.getPricing = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      pricing: PRICING
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
