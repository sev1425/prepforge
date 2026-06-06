const Question = require('../models/Question');
const Problem = require('../models/Problem');

const getAllQuestions = async (req, res, next) => {
  try {
    const { topic, difficulty } = req.query;
    const filter = {};

    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter).sort({ difficulty: 1, title: 1 });

    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions,
    });
  } catch (error) {
    next(error);
  }
};

const getQuestion = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        error: 'Question not found',
      });
    }

    res.status(200).json({
      success: true,
      data: question,
    });
  } catch (error) {
    next(error);
  }
};

const addQuestionToUser = async (req, res, next) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        error: 'Question not found',
      });
    }

    // Check if user already has this problem
    const existing = await Problem.findOne({
      userId: req.user._id,
      title: question.title,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        error: 'You already have this problem in your list',
      });
    }

    // Create a new problem based on the question
    const problem = await Problem.create({
      title: question.title,
      topic: question.topic,
      difficulty: question.difficulty,
      link: question.link,
      status: 'attempted',
      userId: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Problem added to your list',
      data: problem,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllQuestions,
  getQuestion,
  addQuestionToUser,
};
