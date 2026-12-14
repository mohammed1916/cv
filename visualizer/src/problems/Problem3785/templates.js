// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count conflicts and pair swaps',
  templateName: 'problem3785-main',
  title: 'Minimum Swaps to Avoid Forbidden Values',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count the conflicting values and pair mismatched positions to swap them directly.' },
  ],
  patterns: [
    { name: 'Count conflicts and pair swaps', text: 'Count the conflicting values and pair mismatched positions to swap them directly.' },
  ],
};
