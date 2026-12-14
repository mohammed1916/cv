// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'GCD and power of two check',
  templateName: 'problem2543-main',
  title: 'Check if Point Is Reachable',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'The point is reachable exactly when the gcd of its coordinates is a power of two.' },
  ],
  patterns: [
    { name: 'GCD and power of two check', text: 'The point is reachable exactly when the gcd of its coordinates is a power of two.' },
  ],
};
