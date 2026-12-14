// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Stack reduction',
  templateName: 'problem1003-main',
  title: 'Check If Word Is Valid After Substitutions',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Push characters and pop whenever the top three form abc; the string is valid when the stack ends empty.' },
  ],
  patterns: [
    { name: 'Stack reduction', text: 'Push characters and pop whenever the top three form abc; the string is valid when the stack ends empty.' },
  ],
};
