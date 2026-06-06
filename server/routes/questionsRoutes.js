const express = require('express');
const router = express.Router();
const {
  getAllQuestions,
  getQuestion,
  addQuestionToUser,
} = require('../controllers/questionsController');
const { protect } = require('../middleware/auth');

router.get('/', getAllQuestions);
router.get('/:id', getQuestion);
router.post('/:id/add', protect, addQuestionToUser);

module.exports = router;
