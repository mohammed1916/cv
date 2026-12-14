// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'JavaScript',
  pattern: 'Cache keyed by arguments',
  templateName: 'problem2623-main',
  title: 'Memoize',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Serialize the argument list into a key and store the result the first time it is seen.' },
  ],
  patterns: [
    { name: 'Cache keyed by arguments', text: 'Serialize the argument list into a key and store the result the first time it is seen.' },
  ],
};
