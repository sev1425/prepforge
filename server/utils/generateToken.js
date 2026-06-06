const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token
 * 
 * WHY a separate utility?
 * - Used in BOTH register and login controllers
 * - If we ever change the token structure, we change it in ONE place
 * - DRY principle: Don't Repeat Yourself
 * 
 * WHAT'S INSIDE THE TOKEN?
 * - Payload: { id: "user's MongoDB _id" }
 * - This gets encoded (NOT encrypted!) into the token
 * - Anyone can READ a JWT payload (it's base64), but they can't MODIFY it
 *   because it's signed with JWT_SECRET
 * 
 * WHAT IS expiresIn?
 * - "7d" means the token is valid for 7 days
 * - After that, the user must log in again
 * - Short expiry = more secure (if token is stolen, it expires soon)
 * - Long expiry = better UX (user doesn't have to keep logging in)
 * - 7 days is a common balance for web apps
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

module.exports = generateToken;
