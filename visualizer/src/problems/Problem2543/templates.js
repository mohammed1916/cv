// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 365, title: 'Water and Jug Problem', relation: 'similar_to', pattern: 'reachability decided by a gcd condition' },
  { number: 780, title: 'Reaching Points', relation: 'similar_to', pattern: 'reverse the allowed moves to test reachability' },
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'general_pattern', pattern: 'gcd as the key quantity' },
];

export const template = {
  category: 'Math',
  pattern: 'GCD and power of two check',
  templateName: 'problem2543-main',
  title: 'Check if Point Is Reachable',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other step set', text: 'Different allowed moves change which gcd values are reachable.' },
    { name: 'Fewer moves', text: 'Limiting moves to one direction removes the reverse step logic.' },
  ],
  patterns: [
    { name: 'Gcd test', text: 'Reduce the coordinates to their gcd.' },
    { name: 'Power of two', text: 'The point is reachable exactly when the gcd is a power of two.' },
  ],
};
