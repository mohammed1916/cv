// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 91, title: 'Decode Ways', relation: 'similar_to', pattern: 'split digits into valid pieces left to right' },
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'dynamic programming over string prefixes' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Dynamic programming over substrings',
  templateName: 'approach-dynamic-programming-over-substrings',
  title: 'Partition String Into Substrings With Values at Most K',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Different bound', text: 'A larger limit just changes the length of substrings worth trying.' },
    { name: 'Greedy shortcut', text: 'Extend the current piece while its value stays within the limit, then cut, since shorter pieces never help.' },
  ],
  patterns: [
    { name: 'Digit by digit', text: 'Grow a substring until its value passes the limit, then start a new one.' },
    { name: 'Single digit too big', text: 'If one digit already exceeds the limit, no partition exists.' },
  ],
};
