// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Colour-by-colour counting DP.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Colour-by-colour counting DP',
  templateName: 'probability-of-a-two-boxes-having-the-same-number-of-distinct-balls',
  title: 'Probability of a Two Boxes Having The Same Number of Distinct Balls',
  similarProblems: [
    { number: 1569, title: 'Number of Ways to Reorder Array to Get Same BST', relation: 'general_pattern', pattern: 'count arrangements with binomial coefficients' },
    { number: 1155, title: 'Number of Dice Rolls With Target Sum', relation: 'general_pattern', pattern: 'count combinations with a table over a running total' },
  ],
  code: python,
  commonChanges: [
    { name: 'More boxes', text: 'Add a dimension per extra box, or move to a generating function.' },
    { name: 'Equal ball counts only', text: 'Drop the distinct-colour dimension if only the totals must match.' },
    { name: 'Exact fractions', text: 'Keep counts as integers and divide once at the end to avoid rounding drift.' },
  ],
  patterns: [
    { name: 'Split each colour', text: 'For each colour, choose how many of its balls go into box one; the rest go to box two.' },
    { name: 'Track what must match', text: 'Balls in box one and the difference in colour counts are the only state needed.' },
    { name: 'Weight by arrangements', text: 'Multiply each split by the ways to choose which balls move, then divide by all splits at the end.' },
  ],
};
