const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables FIRST (before anything else uses them)
dotenv.config();

// Import routes
const authRoutes = require('./routes/authRoutes');
const problemRoutes = require('./routes/problemRoutes');
const questionsRoutes = require('./routes/questionsRoutes');
const statsRoutes = require('./routes/statsRoutes');
const submissionRoutes = require('./routes/submissionRoutes');

// Initialize Express app
const app = express();

/**
 * MIDDLEWARE SETUP
 * 
 * ORDER MATTERS in Express middleware!
 * 1. CORS — must be first so browsers allow requests
 * 2. Body parsers — so req.body is available in routes
 * 3. Routes — actual API endpoints
 * 4. Error handler — MUST be last (catches errors from routes)
 */

// Enable CORS (Cross-Origin Resource Sharing)
// WHY? Frontend runs on localhost:5173, backend on localhost:5000
// Browsers block requests between different origins by default (security)
// CORS tells the browser: "requests from this origin are allowed"
app.use(
  cors({
    origin: process.env.NODE_ENV === 'production' 
      ? 'https://your-frontend-url.vercel.app'  // Restrict in production
      : 'http://localhost:5173',                  // Vite's default port
    credentials: true,
  })
);

// Parse JSON request bodies (for POST/PUT requests)
app.use(express.json());

// Parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

/**
 * MOUNT ROUTES
 * 
 * app.use('/api/auth', authRoutes) means:
 * - Take ALL routes defined in authRoutes
 * - Prefix them with '/api/auth'
 * - So router.post('/register') becomes POST /api/auth/register
 */
app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/questions', questionsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/submissions', submissionRoutes);

// Health check endpoint (useful for deployment monitoring)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PrepForge API is running 🚀',
    timestamp: new Date().toISOString(),
  });
});

// Global error handler (MUST be after routes)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to MongoDB first, then start listening
  await connectDB();

  app.listen(PORT, () => {
    console.log(`\n🚀 PrepForge API Server running on port ${PORT}`);
    console.log(`📍 Environment: ${process.env.NODE_ENV}`);
    console.log(`🔗 http://localhost:${PORT}/api/health\n`);
  });
};

startServer();
