// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Interval table of best encodings.
import { python } from './algorithm';

const SIMILAR = [
  { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'works with the same k[block] notation in reverse' },
  { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'detects a block that repeats to build the string' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'fills an interval table over substrings' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Interval table of best encodings',
  templateName: 'interval-best-encoding',
  title: 'Encode String with Shortest Length',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Cost measure', text: 'Change the cost of an encoding, for example counting only letters.' },
    { name: 'Return the length', text: 'Keep only lengths instead of strings to save memory.' },
  ],
  patterns: [
    { name: 'Interval states', text: 'The best answer for a substring depends on smaller substrings inside it.' },
    { name: 'Repeat test', text: 'A substring repeats when its doubled form contains it again at an offset shorter than its length.' },
  ],
};
