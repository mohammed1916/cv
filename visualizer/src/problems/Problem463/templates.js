// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count sides per land cell',
  templateName: 'problem463-main',
  title: 'Island Perimeter',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Each land cell adds 4. Each land neighbour above or to the left removes the 2 sides the two cells share.' },
  ],
  patterns: [
    { name: 'Count sides per land cell', text: 'Each land cell adds 4. Each land neighbour above or to the left removes the 2 sides the two cells share.' },
  ],
};
