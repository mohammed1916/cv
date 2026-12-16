// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Count values then sum multiples.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count values then sum multiples',
  templateName: 'approach-count-values-then-sum-multiples',
  title: 'Sum of Floored Pairs',
  similarProblems: [
    { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'general_pattern', pattern: 'enumerate multiples of each value' },
    { number: 204, title: 'Count Primes', relation: 'general_pattern', pattern: 'harmonic loop over multiples' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Ceil instead of floor', text: 'Change the quotient rule to round up.' },
    { name: 'Smaller values', text: 'Use a direct double loop if values are few.' },
    { name: 'Distinct pairs', text: 'Take care to count pairs with repeated values correctly.' },
  ],
  patterns: [
    { name: 'Count frequencies', text: 'Count each value, then build prefix counts.' },
    { name: 'Blocks of multiples', text: 'For divisor y, values in [k*y, (k+1)*y) all give k.' },
    { name: 'Multiply by counts', text: 'Multiply the block count by k and the count of y.' },
  ],
};
