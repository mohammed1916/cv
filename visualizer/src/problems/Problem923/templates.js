// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Value counts',
  templateName: 'problem923-main',
  title: '3Sum With Multiplicity',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count each value, then combine value triples by the rule for distinct, pair and repeated values.' },
  ],
  patterns: [
    { name: 'Value counts', text: 'Count each value, then combine value triples by the rule for distinct, pair and repeated values.' },
  ],
};
