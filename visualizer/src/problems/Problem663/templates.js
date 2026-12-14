// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Subtree sums',
  templateName: 'problem663-main',
  title: 'Equal Tree Partition',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'A cut is valid when a non-root subtree sums to half the total.' },
  ],
  patterns: [
    { name: 'Subtree sums', text: 'A cut is valid when a non-root subtree sums to half the total.' },
  ],
};
