const mongoose = require('mongoose');

/**
 * Submission Schema
 * 
 * Tracks every solution attempt:
 * - User can submit code for any problem
 * - Each submission is timestamped
 * - Status shows if it's pending, accepted, or wrong
 * - We store the actual code for reference
 */
const submissionSchema = new mongoose.Schema(
  {
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Problem',
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    code: {
      type: String,
      required: [true, 'Code is required'],
      maxlength: [50000, 'Code cannot exceed 50KB'],
    },
    language: {
      type: String,
      required: [true, 'Language is required'],
      enum: ['javascript', 'python', 'java', 'cpp', 'c'],
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'wrong_answer', 'runtime_error', 'timeout'],
      default: 'pending',
    },
    output: {
      type: String,
      default: null,
    },
    error: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index: get submissions for a specific user on a specific problem
submissionSchema.index({ userId: 1, problemId: 1 });

module.exports = mongoose.model('Submission', submissionSchema);
