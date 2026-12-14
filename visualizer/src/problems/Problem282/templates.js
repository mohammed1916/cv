// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Backtracking',
  pattern: 'Backtracking with the last term',
  templateName: 'problem282-main',
  title: 'Expression Add Operators',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Choose each operand, then try +, - and *. For *, subtract the previous term and add it multiplied by the new operand, so precedence is respected in one pass.' },
  ],
  patterns: [
    { name: 'Backtracking with the last term', text: 'Choose each operand, then try +, - and *. For *, subtract the previous term and add it multiplied by the new operand, so precedence is respected in one pass.' },
  ],
};
