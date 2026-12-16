// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Strings',
  pattern: 'Adjacent pair set',
  templateName: 'problem3083-main',
  title: 'Existence of a Substring in a String and Its Reverse',
  similarProblems: [
    { number: 1346, title: 'Check If N and Its Double Exist', relation: 'similar_to', pattern: 'test membership in a set of seen values' },
    { number: 2000, title: 'Reverse Prefix of Word', relation: 'similar_to', pattern: 'work with the reverse of a string piece' },
  ],
  code: python,
  commonChanges: [
    { name: 'Longer pieces', text: 'Check windows of length three or more by comparing with the reverse of the whole string.' },
    { name: 'Overlap allowed', text: 'Reverse pairs may reuse the same letters, which is why a plain set works.' },
  ],
  patterns: [
    { name: 'Pair set', text: 'Store every adjacent two-letter pair.' },
    { name: 'Test the reverse', text: 'Look for the reversed pair in the same set.' },
  ],
};
