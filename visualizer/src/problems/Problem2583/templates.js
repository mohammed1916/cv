// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Level sums with a size-k min heap',
  templateName: 'problem2583-main',
  title: 'Kth Largest Sum in a Binary Tree',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sum each level, keep the k largest sums in a min heap, and read the top.' },
  ],
  patterns: [
    { name: 'Level sums with a size-k min heap', text: 'Sum each level, keep the k largest sums in a min heap, and read the top.' },
  ],
};
