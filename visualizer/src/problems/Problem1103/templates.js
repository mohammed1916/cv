// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Round simulation',
  templateName: 'problem1103-main',
  title: 'Distribute Candies to People',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Each round gives the next amount to each person in turn, with the last person getting whatever remains.' },
  ],
  patterns: [
    { name: 'Round simulation', text: 'Each round gives the next amount to each person in turn, with the last person getting whatever remains.' },
  ],
};
