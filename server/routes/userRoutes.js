const express = require('express');
const router = express.Router();
const { getUsers, getProfile, updateProfile, changePassword } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// User search (existing)
router.route('/').get(protect, getUsers);

// Profile routes
router.route('/profile').get(protect, getProfile).put(protect, updateProfile);
router.route('/change-password').put(protect, changePassword);

module.exports = router;
