/**
 * Curated list of top-tier DSA problems (Blind 75 Subset)
 * These are injected into a new user's dashboard automatically upon registration.
 */

const SEED_PROBLEMS = [
  {
    title: 'Two Sum',
    topic: 'Arrays',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/two-sum/',
    notes: 'Hint: Use a hash map to store the complement of the current element.',
  },
  {
    title: 'Valid Parentheses',
    topic: 'Stack',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/valid-parentheses/',
    notes: 'Classic stack problem. Map closing brackets to opening brackets.',
  },
  {
    title: 'Merge Two Sorted Lists',
    topic: 'LinkedList',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/merge-two-sorted-lists/',
    notes: 'Use a dummy node to simplify edge cases.',
  },
  {
    title: 'Best Time to Buy and Sell Stock',
    topic: 'Arrays',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    notes: 'Track the minimum price seen so far and the maximum profit.',
  },
  {
    title: 'Valid Palindrome',
    topic: 'Two Pointers',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/valid-palindrome/',
    notes: 'Two pointers from start and end. Ignore non-alphanumeric chars.',
  },
  {
    title: 'Invert Binary Tree',
    topic: 'Trees',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/invert-binary-tree/',
    notes: 'Recursively swap left and right children.',
  },
  {
    title: '3Sum',
    topic: 'Two Pointers',
    difficulty: 'Medium',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/3sum/',
    notes: 'Sort the array first. Iterate and use two pointers for the remaining two elements.',
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    topic: 'Sliding Window',
    difficulty: 'Medium',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    notes: 'Use a set or map to track characters in the current window.',
  },
  {
    title: 'Number of Islands',
    topic: 'Graphs',
    difficulty: 'Medium',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/number-of-islands/',
    notes: 'Classic BFS/DFS on a grid. Mark visited cells to avoid loops.',
  },
  {
    title: 'Climbing Stairs',
    topic: 'Dynamic Programming',
    difficulty: 'Easy',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/climbing-stairs/',
    notes: 'Fibonacci sequence. Can be optimized to O(1) space.',
  },
  {
    title: 'Coin Change',
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/coin-change/',
    notes: 'Bottom-up DP. dp[i] = min coins to make amount i.',
  },
  {
    title: 'Course Schedule',
    topic: 'Graphs',
    difficulty: 'Medium',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/course-schedule/',
    notes: 'Topological sort (Kahn\'s algorithm) or DFS cycle detection.',
  },
  {
    title: 'Merge Intervals',
    topic: 'Sorting',
    difficulty: 'Medium',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/merge-intervals/',
    notes: 'Sort by start time, then merge overlapping intervals sequentially.',
  },
  {
    title: 'Minimum Window Substring',
    topic: 'Sliding Window',
    difficulty: 'Hard',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/minimum-window-substring/',
    notes: 'Two pointers with a frequency map to track required characters.',
  },
  {
    title: 'Serialize and Deserialize Binary Tree',
    topic: 'Trees',
    difficulty: 'Hard',
    status: 'unattempted',
    link: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/',
    notes: 'Use BFS or pre-order DFS with null markers.',
  }
];

module.exports = SEED_PROBLEMS;
