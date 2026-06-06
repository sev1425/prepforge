const Problem = require('../models/Problem');
const User = require('../models/User');

/**
 * Stats Controller — Dashboard Analytics
 * 
 * WHY separate stats endpoints instead of calculating in frontend?
 * - MongoDB aggregate() is WAY faster than fetching all problems and counting in JS
 * - Reduces data transfer: send summary, not 1000 problems
 * - The database is optimized for this — let it do the heavy lifting
 * 
 * WHAT IS aggregate()?
 * - MongoDB's data processing pipeline
 * - Like SQL GROUP BY, COUNT, SUM — but more powerful
 * - Each stage transforms the data: match → group → sort → project
 */

/**
 * @desc    Get overview stats (total solved, streak, topic count)
 * @route   GET /api/stats/overview
 * @access  Private
 */
const getOverview = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    // Count problems by status
    const statusCounts = await Problem.aggregate([
      { $match: { userId: req.user._id } }, // Only this user's problems
      {
        $group: {
          _id: '$status',        // Group by status field
          count: { $sum: 1 },    // Count each group
        },
      },
    ]);

    // Convert array to a cleaner object: [{ _id: "solved", count: 5 }] → { solved: 5 }
    const statusMap = {};
    statusCounts.forEach((item) => {
      statusMap[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      data: {
        totalSolved: user.totalSolved,
        streak: user.streak,
        lastSolvedDate: user.lastSolvedDate,
        statusBreakdown: {
          solved: statusMap.solved || 0,
          attempted: statusMap.attempted || 0,
          revisit: statusMap.revisit || 0,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get problems solved per day (last 30 days)
 * @route   GET /api/stats/daily
 * @access  Private
 */
const getDailyStats = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const dailyStats = await Problem.aggregate([
      {
        $match: {
          userId: req.user._id,
          solvedDate: { $gte: thirtyDaysAgo }, // Only last 30 days
        },
      },
      {
        $group: {
          _id: {
            // Group by date (ignoring time) using dateToString
            $dateToString: { format: '%Y-%m-%d', date: '$solvedDate' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } }, // Sort by date ascending
    ]);

    // Transform to cleaner format: [{ date: "2024-01-15", count: 3 }]
    const data = dailyStats.map((item) => ({
      date: item._id,
      count: item.count,
    }));

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get problems grouped by topic with difficulty split
 * @route   GET /api/stats/topics
 * @access  Private
 */
const getTopicStats = async (req, res, next) => {
  try {
    const topicStats = await Problem.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: '$topic',
          total: { $sum: 1 },
          // Count each difficulty within each topic
          easy: {
            $sum: { $cond: [{ $eq: ['$difficulty', 'Easy'] }, 1, 0] },
          },
          medium: {
            $sum: { $cond: [{ $eq: ['$difficulty', 'Medium'] }, 1, 0] },
          },
          hard: {
            $sum: { $cond: [{ $eq: ['$difficulty', 'Hard'] }, 1, 0] },
          },
        },
      },
      { $sort: { total: -1 } }, // Most solved topics first
    ]);

    const data = topicStats.map((item) => ({
      topic: item._id,
      total: item.total,
      easy: item.easy,
      medium: item.medium,
      hard: item.hard,
    }));

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get difficulty distribution (Easy/Medium/Hard counts)
 * @route   GET /api/stats/difficulty
 * @access  Private
 */
const getDifficultyStats = async (req, res, next) => {
  try {
    const difficultyStats = await Problem.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: '$difficulty',
          count: { $sum: 1 },
        },
      },
    ]);

    const data = { Easy: 0, Medium: 0, Hard: 0 };
    difficultyStats.forEach((item) => {
      data[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOverview,
  getDailyStats,
  getTopicStats,
  getDifficultyStats,
};
