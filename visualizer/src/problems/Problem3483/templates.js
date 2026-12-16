// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Enumerate digit triples',
  templateName: 'problem3483-main',
  title: 'Unique 3-Digit Even Numbers',
  similarProblems: [
    { number: 2094, title: 'Finding 3-Digit Even Numbers', relation: 'similar_to', pattern: 'choose three distinct positions' },
    { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'order digits without reuse' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different length', text: 'For longer numbers, loop over longer position choices.' },
    { name: 'Odd result', text: 'Test the last digit for odd instead of even.' },
    { name: 'Count only', text: 'Count digit-frequency combinations instead of building every number.' },
  ],
  patterns: [
    { name: 'Enumerate digit triples', text: 'Try every ordered choice of three digits and keep the distinct even results.' },
  ],
};
