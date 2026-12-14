// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Bipartite matching',
  templateName: 'problem2123-main',
  title: 'Minimum Operations to Remove Adjacent Ones in Matrix',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Colour cells by the parity of row plus column; adjacent ones lie on opposite sides, so the answer is the maximum matching between the two sides.' },
  ],
  patterns: [
    { name: 'Bipartite matching', text: 'Colour cells by the parity of row plus column; adjacent ones lie on opposite sides, so the answer is the maximum matching between the two sides.' },
  ],
};
