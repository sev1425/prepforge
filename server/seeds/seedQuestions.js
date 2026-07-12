const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Question = require('./models/Question');

dotenv.config();

const questions = [
  {
    title: 'Two Sum',
    description:
      'You are handed a list of numbers and a target value. Find the two entries in the list that add up to exactly the target, and return their positions. You may assume every input has exactly one valid pair, and you cannot use the same entry twice.',
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'nums[0] + nums[1] = 2 + 7 = 9' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]', explanation: 'nums[1] + nums[2] = 2 + 4 = 6' },
      { input: 'nums = [3, 3], target = 6', output: '[0, 1]' },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Exactly one valid answer exists',
    ],
    topic: 'Arrays',
    difficulty: 'Easy',
    companies: ['Amazon', 'Google', 'Facebook'],
    frequency: 'High',
  },
  {
    title: 'Reverse String',
    description:
      'Reverse an array of characters in place, without allocating a second array. Your function should mutate the input directly and use only constant extra space.',
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
    ],
    constraints: [
      '1 <= s.length <= 10^5',
      's[i] is a printable ASCII character',
    ],
    topic: 'Strings',
    difficulty: 'Easy',
    companies: ['Amazon', 'Microsoft'],
    frequency: 'Medium',
  },
  {
    title: 'Valid Parentheses',
    description:
      'Given a string made only of the bracket characters (, ), {, }, [ and ], decide whether the brackets are properly balanced — every opening bracket must be closed by the same type of bracket, in the correct order.',
    examples: [
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
      { input: 's = "([)]"', output: 'false', explanation: 'The brackets close out of order.' },
      { input: 's = "{[]}"', output: 'true' },
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists only of the characters ()[]{}',
    ],
    topic: 'Stack',
    difficulty: 'Easy',
    companies: ['Google', 'Facebook', 'Amazon'],
    frequency: 'High',
  },
  {
    title: 'Linked List Cycle',
    description:
      'Given the head node of a singly linked list, determine whether the list loops back on itself at any point, forming a cycle rather than terminating in null.',
    examples: [
      { input: 'head = [3,2,0,-4], the tail connects back to the node at index 1', output: 'true' },
      { input: 'head = [1,2], the tail connects back to the node at index 0', output: 'true' },
      { input: 'head = [1]', output: 'false' },
    ],
    constraints: [
      'The number of nodes is in the range [0, 10^4]',
      '-10^5 <= Node.val <= 10^5',
      'Aim for O(1) extra space',
    ],
    topic: 'LinkedList',
    difficulty: 'Easy',
    companies: ['Amazon', 'Microsoft'],
    frequency: 'Medium',
  },
  {
    title: 'Binary Tree Level Order Traversal',
    description:
      'Given the root of a binary tree, group its node values level by level, from top to bottom, and return them as a list of lists — one inner list per depth.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' },
    ],
    constraints: [
      'The number of nodes is in the range [0, 2000]',
      '-1000 <= Node.val <= 1000',
    ],
    topic: 'Trees',
    difficulty: 'Medium',
    companies: ['Amazon', 'Google', 'Microsoft'],
    frequency: 'High',
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    description:
      'Given a string, find the length of the longest stretch of consecutive characters that contains no repeated character.',
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with length 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with length 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with length 3.' },
    ],
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols, and spaces',
    ],
    topic: 'Strings',
    difficulty: 'Medium',
    companies: ['Amazon', 'Google'],
    frequency: 'High',
  },
  {
    title: 'Merge k Sorted Lists',
    description:
      'You have k singly linked lists, each already sorted in ascending order. Merge all of them into a single sorted linked list and return its head.',
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', output: '[]' },
      { input: 'lists = [[]]', output: '[]' },
    ],
    constraints: [
      'k == lists.length',
      '0 <= k <= 10^4',
      '0 <= lists[i].length <= 500',
      '-10^4 <= lists[i][j] <= 10^4',
      'Each individual list is already sorted',
    ],
    topic: 'LinkedList',
    difficulty: 'Hard',
    companies: ['Google', 'Amazon', 'Microsoft'],
    frequency: 'High',
  },
  {
    title: 'Word Ladder',
    description:
      'Starting from beginWord, you may change exactly one letter at a time to reach a new word, but every intermediate word must appear in the given wordList. Find the number of words used in the shortest chain that reaches endWord (counting both ends), or report that no such chain exists.',
    examples: [
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        output: '5',
        explanation: 'One shortest chain is hit -> hot -> dot -> dog -> cog.',
      },
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        output: '0',
        explanation: 'endWord "cog" is not in wordList, so no chain can reach it.',
      },
    ],
    constraints: [
      '1 <= beginWord.length <= 10',
      'endWord.length == beginWord.length',
      '1 <= wordList.length <= 5000',
      'All words consist of lowercase English letters',
    ],
    topic: 'Graphs',
    difficulty: 'Hard',
    companies: ['Amazon', 'Facebook'],
    frequency: 'Medium',
  },
  {
    title: 'Search in Rotated Sorted Array',
    description:
      'An array of distinct numbers, originally sorted in ascending order, has been rotated at some unknown pivot. Given the rotated array and a target value, find the index of the target in O(log n) time, or return -1 if it is not present.',
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
      { input: 'nums = [1], target = 0', output: '-1' },
    ],
    constraints: [
      '1 <= nums.length <= 5000',
      '-10^4 <= nums[i] <= 10^4',
      'All values in nums are unique',
      'nums was originally sorted then rotated at some pivot',
    ],
    topic: 'Binary Search',
    difficulty: 'Medium',
    companies: ['Amazon', 'Google'],
    frequency: 'High',
  },
  {
    title: 'Coin Change',
    description:
      'You are given a set of coin denominations and a target amount. Determine the fewest number of coins needed to make up that amount using unlimited coins of each denomination. If the amount cannot be made up, return -1.',
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
      { input: 'coins = [1], amount = 0', output: '0' },
    ],
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 2^31 - 1',
      '0 <= amount <= 10^4',
    ],
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    companies: ['Google', 'Amazon', 'Facebook'],
    frequency: 'High',
  },
  {
    title: 'Number of Islands',
    description:
      'You are given a 2D grid of "1"s (land) and "0"s (water). An island is a group of land cells connected horizontally or vertically. Count how many separate islands exist in the grid.',
    examples: [
      {
        input: 'grid = [["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]',
        output: '3',
      },
      {
        input: 'grid = [["1","1","1"],["0","1","0"],["1","1","1"]]',
        output: '1',
      },
    ],
    constraints: [
      'm == grid.length, n == grid[i].length',
      '1 <= m, n <= 300',
      'grid[i][j] is either "0" or "1"',
    ],
    topic: 'Graphs',
    difficulty: 'Medium',
    companies: ['Amazon', 'Google', 'Microsoft'],
    frequency: 'High',
  },
  {
    title: 'Median of Two Sorted Arrays',
    description:
      'Given two sorted arrays of possibly different lengths, find the median of the combined set of all their elements. Your solution should run in O(log(m + n)) time.',
    examples: [
      { input: 'nums1 = [1,3], nums2 = [2]', output: '2.0', explanation: 'Merged array = [1,2,3], median is 2.' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.5', explanation: 'Merged array = [1,2,3,4], median is (2 + 3) / 2.' },
    ],
    constraints: [
      'nums1.length == m, nums2.length == n',
      '0 <= m, n <= 1000',
      '1 <= m + n <= 2000',
      '-10^6 <= nums1[i], nums2[i] <= 10^6',
    ],
    topic: 'Arrays',
    difficulty: 'Hard',
    companies: ['Google', 'Amazon', 'Microsoft'],
    frequency: 'Medium',
  },
  {
    title: 'Implement Trie',
    description:
      'Design a prefix tree (trie) that supports three operations: inserting a word, checking whether an exact word has been inserted, and checking whether any inserted word starts with a given prefix.',
    examples: [
      {
        input: 'insert("apple"); search("apple"); search("app"); startsWith("app"); insert("app"); search("app")',
        output: 'true, false, true, true',
        explanation: 'After inserting "apple", searching for the exact word "app" fails until it is inserted too, but startsWith("app") succeeds right away since "apple" begins with "app".',
      },
    ],
    constraints: [
      '1 <= word.length, prefix.length <= 2000',
      'word and prefix consist only of lowercase English letters',
      'Up to 3 * 10^4 calls total across insert, search, and startsWith',
    ],
    topic: 'Trees',
    difficulty: 'Medium',
    companies: ['Google', 'Amazon'],
    frequency: 'Medium',
  },
  {
    title: 'Best Time to Buy and Sell Stock',
    description:
      'Given an array where each element is the price of a stock on a given day, find the maximum profit achievable from a single buy followed by a single sell (the sell must happen after the buy). Return 0 if no profit is possible.',
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy at 1, sell at 6, profit = 5.' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'Prices only fall, so no profit is possible.' },
    ],
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^4',
    ],
    topic: 'Arrays',
    difficulty: 'Easy',
    companies: ['Amazon', 'Google'],
    frequency: 'High',
  },
  {
    title: 'Container With Most Water',
    description:
      'You are given an array of heights, one for each vertical line placed along an x-axis. Choose two lines that, together with the x-axis, form a container, and find the pair that holds the most water.',
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: 'The lines at index 1 (height 8) and index 8 (height 7) form the widest, tallest container: min(8,7) * (8-1) = 49.' },
      { input: 'height = [1,1]', output: '1' },
    ],
    constraints: [
      '2 <= height.length <= 10^5',
      '0 <= height[i] <= 10^4',
    ],
    topic: 'Two Pointers',
    difficulty: 'Medium',
    companies: ['Google', 'Amazon', 'Facebook'],
    frequency: 'Medium',
  },
];

const seedQuestions = async () => {
  try {
    await connectDB();

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Insert new questions
    const result = await Question.insertMany(questions);
    console.log(`✅ Seeded ${result.length} questions successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding questions:', error);
    process.exit(1);
  }
};

seedQuestions();