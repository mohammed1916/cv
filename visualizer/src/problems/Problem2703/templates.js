// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Function',
  pattern: 'Count the arguments',
  templateName: 'problem2703-main',
  title: 'Return Length of Arguments Passed',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Use the rest parameter or the arguments length to count the inputs.' },
  ],
  patterns: [
    { name: 'Count the arguments', text: 'Use the rest parameter or the arguments length to count the inputs.' },
  ],
};
