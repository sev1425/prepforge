const Submission = require('../models/Submission');
const Problem = require('../models/Problem');

/**
 * Submission Controller
 * 
 * WHY this structure?
 * - Each submission is tracked separately
 * - Later, we can integrate with a judge system (like Codeforces API)
 * - For now, we store the code and mark as "pending" review
 */

/**
 * @desc    Submit a solution for a problem
 * @route   POST /api/submissions/problems/:problemId/submit
 * @access  Private
 * 
 * Body: { code, language }
 */
const submitSolution = async (req, res, next) => {
  try {
    const { problemId } = req.params;
    const { code, language } = req.body;
    const userId = req.user._id;

    // Validate problem exists and belongs to user
    const problem = await Problem.findOne({
      _id: problemId,
      userId: userId,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        error: 'Problem not found',
      });
    }

    // Validate input
    if (!code || !code.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Code cannot be empty',
      });
    }

    if (!language) {
      return res.status(400).json({
        success: false,
        error: 'Language is required',
      });
    }

    // Create submission
    const submission = await Submission.create({
      problemId,
      userId,
      code,
      language,
      status: 'pending', // In production, would run test cases here
    });

    res.status(201).json({
      success: true,
      message: 'Solution submitted',
      data: submission,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all submissions for a problem
 * @route   GET /api/submissions/problems/:problemId/submissions
 * @access  Private
 */
const getSubmissions = async (req, res, next) => {
  try {
    const { problemId } = req.params;
    const userId = req.user._id;

    // Verify user owns this problem
    const problem = await Problem.findOne({
      _id: problemId,
      userId: userId,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        error: 'Problem not found',
      });
    }

    // Get all submissions for this problem
    const submissions = await Submission.find({
      problemId,
      userId,
    }).sort({ createdAt: -1 }); // Newest first

    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a specific submission
 * @route   GET /api/submissions/submissions/:id
 * @access  Private
 */
const getSubmissionById = async (req, res, next) => {
  try {
    const submission = await Submission.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!submission) {
      return res.status(404).json({
        success: false,
        error: 'Submission not found',
      });
    }

    res.status(200).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitSolution,
  getSubmissions,
  getSubmissionById,
};
