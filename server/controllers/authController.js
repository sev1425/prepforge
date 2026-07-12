const User = require('../models/User');
const Problem = require('../models/Problem');
const generateToken = require('../utils/generateToken');
const SEED_PROBLEMS = require('../utils/seedData');

/**
 * Auth Controller
 * 
 * WHY controllers are separate from routes?
 * - Routes define WHAT URL triggers WHAT function
 * - Controllers define the ACTUAL LOGIC
 * - This separation = MVC pattern (Model-View-Controller)
 * - You can swap routes without touching logic, and vice versa
 */

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Create the user
    const user = await User.create({
      name,
      email,
      password,
    });

    // Seed the user's dashboard with default questions
    const userProblems = SEED_PROBLEMS.map((problem) => ({
      ...problem,
      userId: user._id,
    }));
    await Problem.insertMany(userProblems);

    // Send back the user details + JWT token
    res.status(201).json({
      success: true,
      data: {
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          totalSolved: user.totalSolved,
          streak: user.streak,
        }
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user AND include password (normally excluded via select: false)
    // WHY +password? Because User schema has `select: false` on password
    // We NEED the hash to compare, but only here — never send it to the client
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
      });
    }

    // Compare entered password with stored hash
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      // WHY same error message for wrong email AND wrong password?
      // Security: If we say "email not found", attackers know which emails exist
      // Always say "invalid email or password" — don't give hints
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          streak: user.streak,
          totalSolved: user.totalSolved,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current logged-in user profile
 * @route   GET /api/auth/me
 * @access  Private (requires JWT)
 */
const getMe = async (req, res, next) => {
  try {
    // req.user is attached by the auth middleware
    const user = await User.findById(req.user._id);

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        streak: user.streak,
        totalSolved: user.totalSolved,
        lastSolvedDate: user.lastSolvedDate,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile (name, email)
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    // Only update fields that were provided
    const updateFields = {};
    if (name) updateFields.name = name;
    if (email) updateFields.email = email;

    const user = await User.findByIdAndUpdate(req.user._id, updateFields, {
      new: true,           // Return the updated document (not the old one)
      runValidators: true, // Run schema validators on update too
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe, updateProfile };
