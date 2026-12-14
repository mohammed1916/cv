// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy sort: take the smallest items while the running total stays within the budget.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sorting then matching small items greedily' },
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'a two-pointer greedy over sorted weights' },
  { number: 826, title: 'Most Profit Assigning Work', relation: 'similar_to', pattern: 'sorting by a key and taking the best that fits' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Sort then take while the budget allows',
  templateName: 'sort-take-budget',
  title: 'How many apples can you put into the basket',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count of fits', text: 'Return the number of items that fit rather than the total.' },
    { name: 'Two budgets', text: 'Track two limits at once while taking items.' },
    { name: 'Unsorted input', text: 'Use a heap when the items arrive unsorted.' },
  ],
  patterns: [
    { name: 'Smallest first', text: 'Taking the smallest items first gives the largest count.' },
    { name: 'Stop at the first miss', text: 'Once the next item exceeds the budget, the rest are larger and also fail.' },
    { name: 'Running total', text: 'A running total decides each step.' },
  ],
};
