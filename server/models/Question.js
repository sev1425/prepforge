const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Question title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    examples: {
      type: [
        {
          input: { type: String, required: true },
          output: { type: String, required: true },
          explanation: { type: String },
        },
      ],
      default: [],
    },
    solution: {
      type: String,
      trim: true,
      default: '',
    },
    constraints: {
      type: [String],
      default: [],
    },
    topic: {
      type: String,
      required: [true, 'Topic is required'],
      enum: {
        values: [
          'Arrays',
          'Strings',
          'LinkedList',
          'Stack',
          'Queue',
          'Trees',
          'Graphs',
          'Dynamic Programming',
          'Greedy',
          'Backtracking',
          'Binary Search',
          'Sorting',
          'Hashing',
          'Heap',
          'Math',
          'Bit Manipulation',
          'Two Pointers',
          'Sliding Window',
          'Recursion',
          'Other',
        ],
        message: '{VALUE} is not a valid topic',
      },
    },
    difficulty: {
      type: String,
      required: [true, 'Difficulty is required'],
      enum: {
        values: ['Easy', 'Medium', 'Hard'],
        message: '{VALUE} is not a valid difficulty level',
      },
    },
    link: {
      type: String,
      trim: true,
    },
    companies: {
      type: [String],
      default: [],
    },
    frequency: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },
    acceptanceRate: {
      type: Number,
      default: 50,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Question', questionSchema);