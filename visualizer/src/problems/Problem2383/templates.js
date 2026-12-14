// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Greedy sum of needs',
  templateName: 'problem2383-main',
  title: 'Minimum Hours of Training to Win a Competition',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Add the energy and experience needed for each opponent in turn and keep the largest shortfall.' },
  ],
  patterns: [
    { name: 'Greedy sum of needs', text: 'Add the energy and experience needed for each opponent in turn and keep the largest shortfall.' },
  ],
};
