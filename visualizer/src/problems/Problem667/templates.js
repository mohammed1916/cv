// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Zig-zag from both ends.
import { python } from './algorithm';

const SIMILAR = [
  { number: 932, title: 'Beautiful Array', relation: 'similar_to', pattern: 'constructs an order with a difference rule' },
  { number: 526, title: 'Beautiful Arrangement', relation: 'similar_to', pattern: 'builds a permutation under a rule' },
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'builds a specific ordering of 1 to n' },
];

export const template = {
  category: 'Construction',
  pattern: 'Zig-zag from both ends',
  templateName: 'zig-zag-two-ends',
  title: 'Beautiful Arrangement II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Reverse', text: 'Reverse the zig-zag for a decreasing finish.' },
    { name: 'Other count', text: 'Change k to get other numbers of distinct differences.' },
  ],
  patterns: [
    { name: 'Alternate ends', text: 'Take the smallest then the largest remaining to shrink the gaps by one each time.' },
    { name: 'Fill the rest', text: 'Remaining values go in order with difference one.' },
  ],
};
