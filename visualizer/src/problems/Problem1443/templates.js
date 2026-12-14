// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Depth-first cost',
  templateName: 'problem1443-main',
  title: 'Minimum Time to Collect All Apples in a Tree',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count the edges that lead to a subtree with an apple, counting each edge twice.' },
  ],
  patterns: [
    { name: 'Depth-first cost', text: 'Count the edges that lead to a subtree with an apple, counting each edge twice.' },
  ],
};
