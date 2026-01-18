const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, 'Room number is required'],
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Room category is required'],
    enum: ['deluxe_garden', 'family_group', 'premium_valley']
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Double', 'Quad'],
    required: true
  },
  capacity: {
    type: Number,
    required: true,
    min: 1,
    max: 6
  },
  description: {
    type: String
  },
  amenities: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  floor: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

// Index for faster queries
roomSchema.index({ category: 1, isActive: 1 });

module.exports = mongoose.model('Room', roomSchema);
