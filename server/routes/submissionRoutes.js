const express = require('express');
const router = express.Router();
const {
  submitSolution,
  getSubmissions,
  getSubmissionById,
} = require('../controllers/submissionController');
const { protect } = require('../middleware/auth');

/**
 * Submission Routes
 * 
 * ALL routes require authentication
 * - POST   /problems/:problemId/submit     → Submit code for a problem
 * - GET    /problems/:problemId/submissions → Get all submissions for a problem
 * - GET    /submissions/:id                 → Get a specific submission
 */

router.use(protect);

router.post('/problems/:problemId/submit', submitSolution);
router.get('/problems/:problemId/submissions', getSubmissions);
router.get('/submissions/:id', getSubmissionById);

module.exports = router;
