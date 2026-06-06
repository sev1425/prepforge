/**
 * Streak Calculator
 * 
 * HOW STREAKS WORK:
 * - Solve at least 1 problem today → streak continues
 * - Miss a day → streak resets to 0
 * - First ever solve → streak starts at 1
 * 
 * WHY a separate utility?
 * - Streak logic is tricky (timezone issues, edge cases)
 * - Keeping it isolated makes it easy to test and modify
 * - Used by the problem controller when adding/deleting problems
 */

/**
 * Calculate the updated streak based on the last solved date
 * @param {Date|null} lastSolvedDate - The user's last solved date
 * @param {Number} currentStreak - The user's current streak count
 * @returns {{ streak: Number, lastSolvedDate: Date }}
 */
const calculateStreak = (lastSolvedDate, currentStreak) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day

  // First time solving a problem
  if (!lastSolvedDate) {
    return { streak: 1, lastSolvedDate: today };
  }

  const lastDate = new Date(lastSolvedDate);
  lastDate.setHours(0, 0, 0, 0);

  // Calculate difference in days
  const diffTime = today.getTime() - lastDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Already solved today — streak stays the same
    return { streak: currentStreak, lastSolvedDate: today };
  } else if (diffDays === 1) {
    // Solved yesterday — streak continues!
    return { streak: currentStreak + 1, lastSolvedDate: today };
  } else {
    // Missed more than 1 day — streak resets
    return { streak: 1, lastSolvedDate: today };
  }
};

module.exports = { calculateStreak };
