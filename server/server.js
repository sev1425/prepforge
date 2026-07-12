const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const Question = require('./models/Question');
const QUESTION_BANK = require('./utils/questionBank');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const problemRoutes = require('./routes/problemRoutes');
const questionsRoutes = require('./routes/questionsRoutes');
const statsRoutes = require('./routes/statsRoutes');
const submissionRoutes = require('./routes/submissionRoutes');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/questions', questionsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/submissions', submissionRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PrepForge API is running 🚀',
    timestamp: new Date().toISOString(),
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Auto-seed question bank if empty
  const count = await Question.countDocuments();
  if (count === 0) {
    await Question.insertMany(QUESTION_BANK);
    console.log(`📚 Seeded ${QUESTION_BANK.length} questions into the library!`);
  }

  app.listen(PORT, () => {
    console.log(`\n🚀 PrepForge API Server running on port ${PORT}`);
    console.log(`📍 Environment: ${process.env.NODE_ENV}`);
    console.log(`🔗 http://localhost:${PORT}/api/health\n`);
  });
};

startServer();

