// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Bit checks',
  templateName: 'problem342-main',
  title: 'Power of Four',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Rule out non-positive values, require exactly one set bit, then require that bit at an even position using a mask.' },
  ],
  patterns: [
    { name: 'Bit checks', text: 'Rule out non-positive values, require exactly one set bit, then require that bit at an even position using a mask.' },
  ],
};
