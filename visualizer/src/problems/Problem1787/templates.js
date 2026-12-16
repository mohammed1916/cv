// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Class by index modulo k with XOR states.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Class by index modulo k with XOR states',
  templateName: 'make-the-xor-of-all-segments-equal-to-zero',
  title: 'Make the XOR of All Segments Equal to Zero',
  similarProblems: [
    { number: 1310, title: 'XOR Queries of a Subarray', relation: 'general_pattern', pattern: 'prefix XOR values' },
    { number: 1442, title: 'Count Triplets That Can Form Two Arrays of Equal XOR', relation: 'general_pattern', pattern: 'XOR of ranges equals zero' },
    { number: 1829, title: 'Maximum XOR for Each Query', relation: 'general_pattern', pattern: 'XOR and bitmasks' },
  ],
  code: python,
  commonChanges: [
    { name: 'Cost model', text: 'If a change costs a different amount, replace the count of changes with that amount.' },
    { name: 'Smaller values', text: 'Reduce the XOR state size if values are bounded by fewer bits.' },
    { name: 'Fixed element', text: 'If an element cannot change, only one value may be kept in that class.' },
  ],
  patterns: [
    { name: 'Index classes', text: 'Positions that differ by k share the same value in the final array.' },
    { name: 'XOR state table', text: 'dp[state] is the cheapest cost so that the classes so far XOR to state.' },
    { name: 'Reuse the global best', text: 'A class may choose a value outside it, using the best cost so far plus the class size.' },
  ],
};
