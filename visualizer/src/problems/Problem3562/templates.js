// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Tree knapsack',
  templateName: 'approach-tree-knapsack',
  title: 'Maximum Profit from Trading Stocks with Discounts',
  similarProblems: [
    { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'tree DP with a parent choice' },
    { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'knapsack over a budget' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Different discount', text: 'Change the discounted price; the second table uses it.' },
    { name: 'Budget per level', text: 'A budget per level needs one knapsack per depth.' },
    { name: 'No discount', text: 'Without discounts, one table is enough.' },
  ],
  patterns: [],
};
