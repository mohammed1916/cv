// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count pairs by height',
  templateName: 'problem3623-main',
  title: 'Count Number of Trapezoids I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count points at each height and combine the pairs of heights into trapezoids.' },
  ],
  patterns: [
    { name: 'Count pairs by height', text: 'Count points at each height and combine the pairs of heights into trapezoids.' },
  ],
};
