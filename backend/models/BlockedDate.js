const mongoose = require('mongoose');

const blockedDateSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Date is required']
  },
  
  // Block type
  blockType: {
    type: String,
    enum: ['full', 'room'], // full = entire property, room = specific room
    default: 'full'
  },
  
  // If room-specific block
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    default: null
  },
  
  // Reason for blocking
  reason: {
    type: String,
    default: 'Maintenance'
  },
  
  // Who blocked it
  blockedBy: {
    type: String,
    default: 'admin'
  }
}, {
  timestamps: true
});

// Compound index for efficient lookups
blockedDateSchema.index({ date: 1, blockType: 1 });
blockedDateSchema.index({ date: 1, room: 1 });

// Static method to check if date is blocked
blockedDateSchema.statics.isDateBlocked = async function(date, roomId = null) {
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  
  // Check for full property block
  const fullBlock = await this.findOne({
    date: targetDate,
    blockType: 'full'
  });
  
  if (fullBlock) return true;
  
  // If roomId provided, check for room-specific block
  if (roomId) {
    const roomBlock = await this.findOne({
      date: targetDate,
      blockType: 'room',
      room: roomId
    });
    
    if (roomBlock) return true;
  }
  
  return false;
};

// Static method to get all blocked dates in a range
blockedDateSchema.statics.getBlockedDatesInRange = async function(startDate, endDate) {
  return await this.find({
    date: {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    }
  }).populate('room', 'roomNumber name');
};

module.exports = mongoose.model('BlockedDate', blockedDateSchema);
