// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template reads columns of words: row k is the k-th letter of every word, padded with spaces and trimmed at the end.
import { python } from './algorithm';

const SIMILAR = [
  { number: 6, title: 'Zigzag Conversion', relation: 'similar_to', pattern: 'characters read by a position rule instead of by row' },
  { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'a word-level transform of a sentence' },
  { number: 557, title: 'Reverse Words in a String III', relation: 'similar_to', pattern: 'per-word transforms joined back' },
];

export const template = {
  category: 'String',
  pattern: 'Column-wise read',
  templateName: 'column-read',
  title: 'Print words vertically',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Pad as you go', text: 'Pad each shorter word while building the row, instead of padding the whole grid.' },
    { name: 'Transpose first', text: 'Build a list of columns and join each one.' },
    { name: 'Trailing spaces', text: 'Remove trailing spaces from each row only, so inner spacing stays.' },
  ],
  patterns: [
    { name: 'Rows are columns', text: 'The k-th row of the output is the k-th letter of each word.' },
    { name: 'Pad before the read', text: 'Shorter words are padded so every column has a letter position.' },
    { name: 'Trim the end', text: 'Trailing spaces from padding are not part of the answer.' },
  ],
};
