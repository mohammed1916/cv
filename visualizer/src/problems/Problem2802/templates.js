// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Binary mapping',
  templateName: 'approach-binary-mapping',
  title: 'Find The K-th Lucky Number',
  similarProblems: [
    { number: 168, title: 'Excel Sheet Column Title', relation: 'similar_to', pattern: 'turn an index into digits of a custom numeral system' },
    { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'build the k-th item in order from digit choices' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other digits', text: 'Use a different digit pair by changing the two characters each bit maps to.' },
    { name: 'More digits', text: 'With three allowed digits, switch from binary to base three with a shifted index.' },
  ],
  patterns: [
    { name: 'Shifted binary counter', text: 'Write k + 1 in binary and drop the leading 1; each remaining bit becomes one of the two digits.' },
    { name: 'Order by length first', text: 'All numbers of one length come before longer ones, which is why the leading bit marks the length.' },
    { name: 'First term', text: 'k = 1 gives the shortest lucky number, which is a single digit.' },
  ],
};
