const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * User Schema
 * 
 * WHY put password hashing in the model?
 * - It's a "pre-save hook" — runs AUTOMATICALLY before every save
 * - This means you NEVER forget to hash the password
 * - Whether you create a user from signup, admin panel, or seed script, it's always hashed
 * - This is called the "Fat Model, Skinny Controller" pattern
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,         // Removes whitespace from both ends
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,       // No two users with same email
      lowercase: true,    // "John@Gmail.COM" → "john@gmail.com"
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please enter a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,      // IMPORTANT: Never include password in query results by default
    },
    streak: {
      type: Number,
      default: 0,
    },
    totalSolved: {
      type: Number,
      default: 0,
    },
    lastSolvedDate: {
      type: Date,
      default: null,      // null = user hasn't solved anything yet
    },
  },
  {
    timestamps: true,     // Adds createdAt and updatedAt automatically
  }
);

/**
 * Pre-save Hook: Hash password before saving
 * 
 * WHY check isModified('password')?
 * - When updating user's name/email, password hasn't changed
 * - Without this check, we'd re-hash the ALREADY hashed password (double-hashing = broken login)
 * 
 * WHY 12 salt rounds?
 * - Salt rounds = how many times bcrypt processes the hash
 * - 10 is standard, 12 is more secure, 15+ is too slow
 * - Each round doubles the time: 12 rounds ≈ 250ms (good balance of security vs speed)
 */
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

/**
 * Instance Method: Compare entered password with hashed password
 * 
 * WHY an instance method?
 * - Called on a user document: user.comparePassword('mypass123')
 * - Keeps password comparison logic with the User model (where it belongs)
 * - bcrypt.compare handles the salt extraction and comparison internally
 */
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
