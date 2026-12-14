// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Try the only-x counts',
  templateName: 'problem3664-main',
  title: 'Two-Letter Card Game',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Try each count of only-x cards and check the remaining letters for pairing.' },
  ],
  patterns: [
    { name: 'Try the only-x counts', text: 'Try each count of only-x cards and check the remaining letters for pairing.' },
  ],
};
