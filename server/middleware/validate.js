const { body, validationResult } = require('express-validator');

/**
 * Validation Middleware
 * 
 * WHY server-side validation?
 * - Client-side validation can be BYPASSED (open browser DevTools → send anything)
 * - Server-side validation is the REAL security layer
 * - express-validator makes this clean and declarative
 * 
 * HOW IT WORKS:
 * 1. Define validation rules (what each field should look like)
 * 2. handleValidationErrors runs AFTER the rules
 * 3. If any rule fails → 400 Bad Request with clear error messages
 * 4. If all rules pass → next() continues to the controller
 */

// Middleware to check validation results and return errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array().map((err) => err.msg),
    });
  }

  next();
};

// Validation rules for user registration
const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),

  handleValidationErrors,
];

// Validation rules for login
const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),

  handleValidationErrors,
];

// Validation rules for creating/updating a problem
const problemValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Problem title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),

  body('topic')
    .trim()
    .notEmpty()
    .withMessage('Topic is required')
    .isIn([
      'Arrays', 'Strings', 'LinkedList', 'Stack', 'Queue',
      'Trees', 'Graphs', 'Dynamic Programming', 'Greedy',
      'Backtracking', 'Binary Search', 'Sorting', 'Hashing',
      'Heap', 'Math', 'Bit Manipulation', 'Two Pointers',
      'Sliding Window', 'Recursion', 'Other',
    ])
    .withMessage('Invalid topic selected'),

  body('difficulty')
    .trim()
    .notEmpty()
    .withMessage('Difficulty is required')
    .isIn(['Easy', 'Medium', 'Hard'])
    .withMessage('Difficulty must be Easy, Medium, or Hard'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes cannot exceed 1000 characters'),

  body('link')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please enter a valid URL'),

  body('status')
    .optional()
    .isIn(['solved', 'attempted', 'revisit'])
    .withMessage('Status must be solved, attempted, or revisit'),

  handleValidationErrors,
];

module.exports = {
  registerValidation,
  loginValidation,
  problemValidation,
};
