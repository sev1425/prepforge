const express = require('express');
const router = express.Router();
const {
  getOverview,
  getDailyStats,
  getTopicStats,
  getDifficultyStats,
} = require('../controllers/statsController');
const { protect } = require('../middleware/auth');

/**
 * Stats Routes — Dashboard Analytics
 * 
 * All routes are private — analytics are personal data
 * Each endpoint serves a specific chart/widget on the dashboard
 */

router.use(protect);

router.get('/overview', getOverview);        // Summary cards
router.get('/daily', getDailyStats);          // Activity heatmap / line chart
router.get('/topics', getTopicStats);         // Topic breakdown bar chart
router.get('/difficulty', getDifficultyStats); // Pie/donut chart

module.exports = router;
