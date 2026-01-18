const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Booking identification
  bookingId: {
    type: String,
    unique: true,
    required: true
  },
  
  // Booking type
  bookingType: {
    type: String,
    required: [true, 'Booking type is required'],
    enum: ['room', 'group']
  },
  
  // Room reference (null for group bookings)
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    default: null
  },
  
  // For room bookings - store category for pricing reference
  roomCategory: {
    type: String,
    enum: ['deluxe_garden', 'family_group', 'premium_valley', null],
    default: null
  },
  
  // Dates
  checkIn: {
    type: Date,
    required: [true, 'Check-in date is required']
  },
  checkOut: {
    type: Date,
    required: [true, 'Check-out date is required']
  },
  
  // Guest information
  guests: {
    type: Number,
    required: [true, 'Number of guests is required'],
    min: 1,
    max: 30
  },
  
  // Guest details
  guestDetails: {
    name: {
      type: String,
      required: [true, 'Guest name is required'],
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    }
  },
  
  // Meal plan (for room bookings)
  mealPlan: {
    type: String,
    enum: ['roomOnly', 'mapai'],
    default: 'roomOnly'
  },
  
  // Pricing
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  
  // Price breakdown for transparency
  priceBreakdown: [{
    date: Date,
    isWeekend: Boolean,
    price: Number
  }],
  
  // Payment tracking
  paymentStatus: {
    type: String,
    enum: ['pending', 'advance_paid', 'fully_paid'],
    default: 'pending'
  },
  
  advanceAmount: {
    type: Number,
    default: 0
  },
  
  balanceDue: {
    type: Number,
    default: 0
  },
  
  // Booking status
  bookingStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'no_show'],
    default: 'pending'
  },
  
  // Source of booking
  source: {
    type: String,
    enum: ['website', 'walk_in', 'phone', 'whatsapp', 'other'],
    default: 'website'
  },
  
  // Admin notes
  adminNotes: {
    type: String,
    default: ''
  },
  
  // Special requests from guest
  specialRequests: {
    type: String,
    default: ''
  },
  
  // Cancellation details
  cancellationReason: {
    type: String,
    default: ''
  },
  cancelledAt: {
    type: Date
  },
  
  // Created by (for admin-created bookings)
  createdBy: {
    type: String,
    enum: ['guest', 'admin'],
    default: 'guest'
  }
}, {
  timestamps: true
});

// Generate unique booking ID
bookingSchema.pre('save', async function(next) {
  if (!this.bookingId) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.bookingId = `NQ${year}${month}${random}`;
  }
  
  // Calculate balance due
  this.balanceDue = this.totalAmount - this.advanceAmount;
  
  next();
});

// Indexes for efficient queries
bookingSchema.index({ checkIn: 1, checkOut: 1 });
bookingSchema.index({ bookingType: 1 });
bookingSchema.index({ bookingStatus: 1 });
bookingSchema.index({ room: 1, checkIn: 1, checkOut: 1 });

// Static method to check date overlap
bookingSchema.statics.hasConflict = async function(checkIn, checkOut, roomId = null, excludeBookingId = null) {
  const query = {
    bookingStatus: { $nin: ['cancelled'] },
    $and: [
      { checkIn: { $lt: new Date(checkOut) } },
      { checkOut: { $gt: new Date(checkIn) } }
    ]
  };
  
  if (roomId) {
    query.room = roomId;
  }
  
  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }
  
  const conflictingBooking = await this.findOne(query);
  return conflictingBooking !== null;
};

// Static method to check if group booking exists for dates
bookingSchema.statics.hasGroupBooking = async function(checkIn, checkOut, excludeBookingId = null) {
  const query = {
    bookingType: 'group',
    bookingStatus: { $nin: ['cancelled'] },
    $and: [
      { checkIn: { $lt: new Date(checkOut) } },
      { checkOut: { $gt: new Date(checkIn) } }
    ]
  };
  
  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }
  
  const groupBooking = await this.findOne(query);
  return groupBooking !== null;
};

// Static method to check if any room bookings exist for dates
bookingSchema.statics.hasRoomBookings = async function(checkIn, checkOut, excludeBookingId = null) {
  const query = {
    bookingType: 'room',
    bookingStatus: { $nin: ['cancelled'] },
    $and: [
      { checkIn: { $lt: new Date(checkOut) } },
      { checkOut: { $gt: new Date(checkIn) } }
    ]
  };
  
  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }
  
  const roomBooking = await this.findOne(query);
  return roomBooking !== null;
};

// Static method to get available rooms for date range
bookingSchema.statics.getAvailableRooms = async function(checkIn, checkOut, Room) {
  // First check if there's a group booking
  const hasGroup = await this.hasGroupBooking(checkIn, checkOut);
  if (hasGroup) {
    return []; // No rooms available during group booking
  }
  
  // Get all booked room IDs for the date range
  const bookedRooms = await this.find({
    bookingType: 'room',
    bookingStatus: { $nin: ['cancelled'] },
    $and: [
      { checkIn: { $lt: new Date(checkOut) } },
      { checkOut: { $gt: new Date(checkIn) } }
    ]
  }).distinct('room');
  
  // Get all active rooms that are not booked
  const availableRooms = await Room.find({
    _id: { $nin: bookedRooms },
    isActive: true
  });
  
  return availableRooms;
};

module.exports = mongoose.model('Booking', bookingSchema);
