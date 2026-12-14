// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Preference rank lookup',
  templateName: 'problem1583-main',
  title: 'Count Unhappy Friends',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Convert preferences to ranks, then test each friend against each friend they like more.' },
  ],
  patterns: [
    { name: 'Preference rank lookup', text: 'Convert preferences to ranks, then test each friend against each friend they like more.' },
  ],
};
