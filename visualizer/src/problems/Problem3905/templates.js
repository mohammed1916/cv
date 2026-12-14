// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Simultaneous BFS by layer',
  templateName: 'problem3905-main',
  title: 'Multi Source Flood Fill',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Expand all frontiers together; each cell takes the maximum colour among the neighbours that reach it first.' },
  ],
  patterns: [
    { name: 'Simultaneous BFS by layer', text: 'Expand all frontiers together; each cell takes the maximum colour among the neighbours that reach it first.' },
  ],
};
