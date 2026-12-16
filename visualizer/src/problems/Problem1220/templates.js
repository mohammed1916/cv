// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 935, title: 'Knight Dialer', relation: 'similar_to', pattern: 'transition table' },
  { number: 576, title: 'Out of Boundary Paths', relation: 'similar_to', pattern: 'transition table' },
  { number: 552, title: 'Student Attendance Record II', relation: 'similar_to', pattern: 'transition table' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Transition table',
  templateName: 'transition-table',
  title: 'Count Vowels Permutation',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Rules', text: 'Change the follow rules.' },
    { name: 'Modulus', text: 'Take the result modulo 1,000,000,007.' },
  ],
  patterns: [
    { name: 'State per last letter', text: 'Counts keyed by the last character.' },
    { name: 'Rolling array', text: 'Only the previous length is needed.' },
  ],
};
