// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Sort into blocks",
  templateName: "maximum-median-sum-of-subsequences-of-size-3",
  title: "Maximum Median Sum of Subsequences of Size 3",
  similarProblems: [
    { number: 1561, title: 'Maximum Number of Coins You Can Get', relation: 'similar_to', pattern: 'sorted greedy' },
    { number: 3457, title: 'Eat Pizzas!', relation: 'similar_to', pattern: 'take alternating values from the end' },
  ],
  code: python,
  commonChanges: [
    { name: 'Group size', text: 'Change the group size and the pick.' },
    { name: 'Smallest median', text: 'Flip the sort for the smallest total.' },
    { name: 'Count', text: 'Use n / 3 groups.' },
  ],
  patterns: [
    { name: "Sort into blocks", text: "Sort the values and take medians from blocks of three in a fixed pattern." },
  ],
};
