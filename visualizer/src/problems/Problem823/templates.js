// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'Sorted DP with division check',
  templateName: 'problem823-main',
  title: 'Problem823',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort the values; for each root count pairs of children whose product is the root, using a hash map of counts.' },
  ],
  patterns: [
    { name: 'Sorted DP with division check', text: 'Sort the values; for each root count pairs of children whose product is the root, using a hash map of counts.' },
  ],
};
