// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Sort per query',
  templateName: 'problem2343-main',
  title: 'Query Kth Smallest Trimmed Number',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each query, trim every number, sort the trimmed strings with their indices, and read the k-th entry.' },
  ],
  patterns: [
    { name: 'Sort per query', text: 'For each query, trim every number, sort the trimmed strings with their indices, and read the k-th entry.' },
  ],
};
