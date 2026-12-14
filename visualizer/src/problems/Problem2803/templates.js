// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Generator',
  pattern: 'Running product generator',
  templateName: 'problem2803-main',
  title: 'Factorial Generator',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep a running product and yield after each multiplication.' },
  ],
  patterns: [
    { name: 'Running product generator', text: 'Keep a running product and yield after each multiplication.' },
  ],
};
