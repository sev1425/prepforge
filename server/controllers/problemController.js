const Problem = require('../models/Problem');
const User = require('../models/User');
const { calculateStreak } = require('../utils/streakCalculator');

/**
 * Problem Controller — Full CRUD
 * 
 * IMPORTANT PATTERN: Every query filters by userId
 * - A user should NEVER see or modify another user's problems
 * - We always add { userId: req.user._id } to every query
 * - This is called "row-level security" at the application layer
 */

/**
 * @desc    Get all problems for the logged-in user
 * @route   GET /api/problems
 * @access  Private
 * 
 * Supports query filters:
 *   GET /api/problems?topic=Arrays&difficulty=Easy&status=solved
 */
const getProblems = async (req, res, next) => {
  try {
    // Build filter object — start with userId (always required)
    const filter = { userId: req.user._id };

    // Add optional filters from query string
    if (req.query.topic) filter.topic = req.query.topic;
    if (req.query.difficulty) filter.difficulty = req.query.difficulty;
    if (req.query.status) filter.status = req.query.status;

    const problems = await Problem.find(filter).sort({ solvedDate: -1 }); // Newest first

    res.status(200).json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single problem by ID
 * @route   GET /api/problems/:id
 * @access  Private
 */
const getProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      userId: req.user._id, // Ensure user owns this problem
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        error: 'Problem not found',
      });
    }

    res.status(200).json({
      success: true,
      data: problem,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new problem
 * @route   POST /api/problems
 * @access  Private
 */
const createProblem = async (req, res, next) => {
  try {
    // Attach the logged-in user's ID to the problem
    req.body.userId = req.user._id;

    const problem = await Problem.create(req.body);

    // Update user's totalSolved count and streak
    const user = await User.findById(req.user._id);
    const { streak, lastSolvedDate } = calculateStreak(
      user.lastSolvedDate,
      user.streak
    );

    user.totalSolved += 1;
    user.streak = streak;
    user.lastSolvedDate = lastSolvedDate;
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Problem added successfully',
      data: problem,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a problem
 * @route   PUT /api/problems/:id
 * @access  Private
 */
const updateProblem = async (req, res, next) => {
  try {
    let problem = await Problem.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        error: 'Problem not found',
      });
    }

    // Update and return the new version
    problem = await Problem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Problem updated successfully',
      data: problem,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a problem
 * @route   DELETE /api/problems/:id
 * @access  Private
 */
const deleteProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        error: 'Problem not found',
      });
    }

    await Problem.findByIdAndDelete(req.params.id);

    // Decrease totalSolved count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { totalSolved: -1 }, // $inc with -1 = decrement by 1
    });

    res.status(200).json({
      success: true,
      message: 'Problem deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem,
};
