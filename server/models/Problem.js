const mongoose = require('mongoose');

/**
 * Problem Schema
 * 
 * WHY enums for topic and difficulty?
 * - Prevents inconsistent data: "arrays" vs "Arrays" vs "ARRAYS"
 * - Makes filtering and analytics reliable
 * - Frontend dropdown menus can use the same list
 * 
 * WHY index on userId?
 * - EVERY query filters problems by userId (users only see their own problems)
 * - Without an index: MongoDB scans ALL problems in the collection (O(n))
 * - With an index: MongoDB jumps directly to that user's problems (O(log n))
 * - At 100,000 problems, this is the difference between 100ms and 1ms
 */
const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Problem title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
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
    status: {
      type: String,
      enum: ['solved', 'attempted', 'revisit', 'unattempted'],
      default: 'unattempted',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
    link: {
      type: String,
      trim: true,         // URL to the problem (LeetCode, GFG, etc.)
    },
    solvedDate: {
      type: Date,
      default: Date.now,  // Defaults to the moment the problem is added
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',        // Creates a relationship: this problem BELONGS TO a user
      required: true,
      index: true,         // Critical for performance — explained above
    },
  },
  {
    timestamps: true,
  }
);

// Compound index: optimize queries that filter by userId AND topic
// Example: "Show me all Arrays problems for user X" → lightning fast
problemSchema.index({ userId: 1, topic: 1 });

module.exports = mongoose.model('Problem', problemSchema);
