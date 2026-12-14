// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Enumerate digit triples',
  templateName: 'problem3483-main',
  title: 'Unique 3-Digit Even Numbers',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Try every ordered choice of three digits and keep the distinct even results.' },
  ],
  patterns: [
    { name: 'Enumerate digit triples', text: 'Try every ordered choice of three digits and keep the distinct even results.' },
  ],
};
