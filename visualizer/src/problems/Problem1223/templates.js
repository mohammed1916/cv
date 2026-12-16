// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 552, title: 'Student Attendance Record II', relation: 'similar_to', pattern: 'count by face and run length' },
  { number: 935, title: 'Knight Dialer', relation: 'similar_to', pattern: 'count by face and run length' },
  { number: 1220, title: 'Count Vowels Permutation', relation: 'similar_to', pattern: 'count by face and run length' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count by face and run length',
  templateName: 'face-run-dp',
  title: 'Dice Roll Simulation',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Limits', text: 'Change the per-face run limit.' },
    { name: 'State', text: 'Add run length or last two faces to the key.' },
  ],
  patterns: [
    { name: 'State by last and run', text: 'Remember the face and how long it repeated.' },
    { name: 'Modulo', text: 'Reduce every addition.' },
  ],
};
