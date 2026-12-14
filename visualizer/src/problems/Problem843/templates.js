// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Minimise the worst bucket',
  templateName: 'problem843-main',
  title: 'Guess the Word',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Guess the candidate whose worst-case group of remaining words is smallest, then keep only words that match the reply.' },
  ],
  patterns: [
    { name: 'Minimise the worst bucket', text: 'Guess the candidate whose worst-case group of remaining words is smallest, then keep only words that match the reply.' },
  ],
};
