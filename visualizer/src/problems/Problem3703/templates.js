// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Stack',
  pattern: 'Stack of symbols',
  templateName: 'approach-stack-of-symbols',
  title: 'Remove K-Balanced Substrings',
  similarProblems: [
    { number: 1209, title: 'Remove All Adjacent Duplicates in String II', relation: 'similar_to', pattern: 'remove a block of size k with a stack of counts' },
    { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack matches opening and closing symbols' },
    { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'delete a matching block on top of a stack' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Block size', text: 'Change k to change how many opening and closing symbols must sit together.' },
    { name: 'Other bracket types', text: 'Compare against the stored opener type when more than one bracket kind exists.' },
  ],
  patterns: [
    { name: 'Push and check the top', text: 'After each push, test whether the top block reads k opens then k closes, and pop it if so.' },
    { name: 'Edge case', text: 'Removals can expose a new block, so check again after each pop.' },
  ],
};
