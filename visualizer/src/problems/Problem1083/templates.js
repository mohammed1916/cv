// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Join and group in SQL',
  templateName: 'problem1083-main',
  title: 'Sales Analysis II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Collect buyers of each product, then exclude buyers of the second product.' },
  ],
  patterns: [
    { name: 'Join and group in SQL', text: 'Collect buyers of each product, then exclude buyers of the second product.' },
  ],
};
