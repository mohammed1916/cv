// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'In-place row update',
  templateName: 'problem119-main',
  title: 'Pascal\\',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Update one row from right to left so each entry adds the two values above it.' },
  ],
  patterns: [
    { name: 'In-place row update', text: 'Update one row from right to left so each entry adds the two values above it.' },
  ],
};
