const express = require('express');
const router = express.Router();
const {
  getProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem,
} = require('../controllers/problemController');
const { protect } = require('../middleware/auth');
const { problemValidation } = require('../middleware/validate');

/**
 * Problem Routes
 * 
 * ALL routes here are PRIVATE (require JWT)
 * - We apply 'protect' to the entire router using router.use()
 * - This means EVERY route below automatically requires authentication
 * - Cleaner than adding 'protect' to each route individually
 * 
 * REST CONVENTION:
 * - GET    /          → List all (getProblems)
 * - GET    /:id       → Get one (getProblem)
 * - POST   /          → Create (createProblem)
 * - PUT    /:id       → Update (updateProblem)
 * - DELETE /:id       → Delete (deleteProblem)
 */

// Apply auth middleware to ALL problem routes
router.use(protect);

router
  .route('/')
  .get(getProblems)
  .post(problemValidation, createProblem);

router
  .route('/:id')
  .get(getProblem)
  .put(problemValidation, updateProblem)
  .delete(deleteProblem);

module.exports = router;
