// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Test each piece for primality',
  templateName: 'problem3765-main',
  title: 'Complete Prime Number',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Split the digits into every prefix and suffix and test each piece with trial division.' },
  ],
  patterns: [
    { name: 'Test each piece for primality', text: 'Split the digits into every prefix and suffix and test each piece with trial division.' },
  ],
};
