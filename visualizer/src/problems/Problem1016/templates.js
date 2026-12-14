// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a check that each value from 1 to N appears as a binary window of the string.
import { python } from './algorithm';

const SIMILAR = [
  { number: 187, title: 'Repeated DNA Sequences', relation: 'similar_to', pattern: 'a sliding window over the string' },
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'searching for a pattern in a text' },
  { number: 1044, title: 'Longest Duplicate Substring', relation: 'similar_to', pattern: 'substring checks with a set' },
];

export const template = {
  category: 'String',
  pattern: 'Binary windows check',
  templateName: 'binary-window-check',
  title: 'Binary string with substrings representing 1 to N',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Largest value only', text: 'Check the largest value first and stop early when it fails.' },
    { name: 'Bit windows', text: 'Read each window as a number with bit shifts.' },
    { name: 'Other range', text: 'Change the range of values checked.' },
  ],
  patterns: [
    { name: 'Each value is a window', text: 'Every number from 1 to N must appear as a window of the binary string.' },
    { name: 'Stop early', text: 'If one value is missing, the answer is false at once.' },
    { name: 'Length limit', text: 'Values larger than the string length cannot appear, so the range is capped.' },
  ],
};
