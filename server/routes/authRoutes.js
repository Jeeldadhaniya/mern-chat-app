const express = require('express');
const router = express.Router();

// 📥 Import Controllers
const {
  registerUser,
  loginUser,
  getMe
} = require('../controllers/authController');

// 🔐 Import Middleware
const { protect } = require('../middleware/authMiddleware');


// =============================
// 🔓 PUBLIC ROUTES (No Token)
// =============================

// 👉 Register User
// POST /api/auth/register
router.post('/register', registerUser);

// 👉 Login User
// POST /api/auth/login
router.post('/login', loginUser);


// =============================
// 🔐 PROTECTED ROUTES (Need JWT)
// =============================

// 👉 Get Current User
// GET /api/auth/me
router.get('/me', protect, getMe);


// =============================
// 🚀 EXPORT ROUTER
// =============================
module.exports = router;