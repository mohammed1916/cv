// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1337, title: 'The K Weakest Rows in a Matrix', relation: 'similar_to', pattern: 'count ones per row and compare rows' },
  { number: 1582, title: 'Special Positions in a Binary Matrix', relation: 'general_pattern', pattern: 'row tallies for a binary matrix' },
];

export const template = {
  category: 'Array',
  pattern: 'Count each row',
  templateName: 'problem2643-main',
  title: 'Row With Maximum Ones',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Last row wins', text: 'For ties choose the last row by using greater or equal in the comparison.' },
    { name: 'Sorted rows', text: 'If rows are sorted, binary search finds the first one in each row.' },
  ],
  patterns: [
    { name: 'Count each row', text: 'Count the ones in each row.' },
    { name: 'Strict better', text: 'Keep the first row that strictly beats the best count so far.' },
  ],
};
