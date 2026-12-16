// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Frequency array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 287, title: 'Find the Duplicate Number', relation: 'similar_to', pattern: 'finds a value that appears more than once' },
  { number: 442, title: 'Find All Duplicates in an Array', relation: 'similar_to', pattern: 'marks values already seen' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'finds the one value that is absent' },
];

export const template = {
  category: 'Counting',
  pattern: 'Frequency array',
  templateName: 'frequency-array-mismatch',
  title: 'Set Mismatch',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'In-place marks', text: 'Mark visited values by negating entries to use constant space.' },
    { name: 'Sum formulas', text: 'Use the sum and the sum of squares to solve for both values.' },
  ],
  patterns: [
    { name: 'Count each value', text: 'A count of two is the duplicate; a count of zero is the missing value.' },
    { name: 'Range matches size', text: 'Values lie in 1 to n, so the counts fit in an array.' },
  ],
};
