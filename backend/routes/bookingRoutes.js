const express = require('express');
const router = express.Router();
const {
  checkAvailability,
  createBooking,
  getBooking,
  getAllBookings,
  updateBookingStatus,
  getCalendarData,
  getPricing
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.post('/check-availability', checkAvailability);
router.post('/', createBooking);
router.get('/pricing', getPricing);
router.get('/:id', getBooking);

// Admin routes
router.get('/', protect, getAllBookings);
router.put('/:id/status', protect, updateBookingStatus);
router.get('/admin/calendar', protect, getCalendarData);

module.exports = router;
