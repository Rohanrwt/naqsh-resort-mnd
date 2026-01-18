const express = require('express');
const router = express.Router();
const {
  login,
  getMe,
  blockDates,
  unblockDates,
  getRooms,
  initializeRooms,
  getDashboardStats
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.post('/login', login);

// Protected routes
router.get('/me', protect, getMe);
router.get('/dashboard', protect, getDashboardStats);
router.get('/rooms', protect, getRooms);
router.post('/init-rooms', protect, authorize('admin'), initializeRooms);
router.post('/block-dates', protect, blockDates);
router.delete('/block-dates', protect, unblockDates);

module.exports = router;
