// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Unique letters, then subtract',
  templateName: 'problem423-main',
  title: 'Reconstruct Original Digits from English',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Some digits have a letter no other digit word uses (z, w, u, x, g). Resolve those first, then subtract their letters from the shared letters of the remaining digits.' },
  ],
  patterns: [
    { name: 'Unique letters, then subtract', text: 'Some digits have a letter no other digit word uses (z, w, u, x, g). Resolve those first, then subtract their letters from the shared letters of the remaining digits.' },
  ],
};
