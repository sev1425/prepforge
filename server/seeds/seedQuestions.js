const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Question = require('./models/Question');

dotenv.config();

const questions = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.',
    topic: 'Arrays',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/two-sum/',
    companies: ['Amazon', 'Google', 'Facebook'],
    frequency: 'High',
  },
  {
    title: 'Reverse String',
    description: 'Write a function that reverses a string. The input string is given as an array of characters s.',
    topic: 'Strings',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/reverse-string/',
    companies: ['Amazon', 'Microsoft'],
    frequency: 'Medium',
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.',
    topic: 'Stack',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/valid-parentheses/',
    companies: ['Google', 'Facebook', 'Amazon'],
    frequency: 'High',
  },
  {
    title: 'Linked List Cycle',
    description: 'Given the head of a linked list, determine if the linked list has a cycle in it.',
    topic: 'LinkedList',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/linked-list-cycle/',
    companies: ['Amazon', 'Microsoft'],
    frequency: 'Medium',
  },
  {
    title: 'Binary Tree Level Order Traversal',
    description: 'Given the root of a binary tree, return the level order traversal of its nodes values.',
    topic: 'Trees',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    companies: ['Amazon', 'Google', 'Microsoft'],
    frequency: 'High',
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    topic: 'Strings',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    companies: ['Amazon', 'Google'],
    frequency: 'High',
  },
  {
    title: 'Merge k Sorted Lists',
    description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.',
    topic: 'LinkedList',
    difficulty: 'Hard',
    link: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    companies: ['Google', 'Amazon', 'Microsoft'],
    frequency: 'High',
  },
  {
    title: 'Word Ladder',
    description: 'Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence.',
    topic: 'Graphs',
    difficulty: 'Hard',
    link: 'https://leetcode.com/problems/word-ladder/',
    companies: ['Amazon', 'Facebook'],
    frequency: 'Medium',
  },
  {
    title: 'Search in Rotated Sorted Array',
    description: 'There is an integer array nums sorted in ascending order (with distinct values). Prior to being passed to your function, nums is rotated at some unknown pivot index.',
    topic: 'Binary Search',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    companies: ['Amazon', 'Google'],
    frequency: 'High',
  },
  {
    title: 'Coin Change',
    description: 'You are given an integer array coins representing coins of different denominations and an integer amount. Return the fewest number of coins.',
    topic: 'Dynamic Programming',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/coin-change/',
    companies: ['Google', 'Amazon', 'Facebook'],
    frequency: 'High',
  },
  {
    title: 'Number of Islands',
    description: 'Given an m x n 2D binary grid grid which represents a map of "1"s (land) and "0"s (water), return the number of islands.',
    topic: 'Graphs',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/number-of-islands/',
    companies: ['Amazon', 'Google', 'Microsoft'],
    frequency: 'High',
  },
  {
    title: 'Median of Two Sorted Arrays',
    description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.',
    topic: 'Arrays',
    difficulty: 'Hard',
    link: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
    companies: ['Google', 'Amazon', 'Microsoft'],
    frequency: 'Medium',
  },
  {
    title: 'Implement Trie',
    description: 'A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings.',
    topic: 'Trees',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/implement-trie-prefix-tree/',
    companies: ['Google', 'Amazon'],
    frequency: 'Medium',
  },
  {
    title: 'Best Time to Buy and Sell Stock',
    description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day.',
    topic: 'Arrays',
    difficulty: 'Easy',
    link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    companies: ['Amazon', 'Google'],
    frequency: 'High',
  },
  {
    title: 'Container With Most Water',
    description: 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).',
    topic: 'Two Pointers',
    difficulty: 'Medium',
    link: 'https://leetcode.com/problems/container-with-most-water/',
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
