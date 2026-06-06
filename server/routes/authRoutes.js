const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { registerValidation, loginValidation } = require('../middleware/validate');

/**
 * Auth Routes
 * 
 * WHAT IS express.Router()?
 * - A mini-app that handles a GROUP of related routes
 * - Keeps routes organized by feature (auth, problems, stats)
 * - In server.js we mount it: app.use('/api/auth', authRoutes)
 * - So all routes here are relative: '/' means '/api/auth/'
 * 
 * ROUTE STRUCTURE:
 * - Public routes (register, login) have NO middleware
 * - Private routes (getMe, updateProfile) use 'protect' middleware
 * - Validation middleware runs BEFORE the controller
 */

// Public routes — no authentication needed
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

// Private routes — JWT required
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

module.exports = router;
