// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: One pointer per sorted list.
import { python } from './algorithm';

const SIMILAR = [
  { number: 23, title: 'Merge k Sorted Lists', relation: 'similar_to', pattern: 'advances the smallest of k list heads' },
  { number: 76, title: 'Minimum Window Substring', relation: 'similar_to', pattern: 'shrinks a window that must cover every need' },
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'pops the smallest from several sorted rows' },
];

export const template = {
  category: 'Heap',
  pattern: 'One pointer per sorted list',
  templateName: 'k-list-pointers-min-advance',
  title: 'Smallest Range Covering Elements from K Lists',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other measure', text: 'Change the range score, for example choose the smallest high end.' },
    { name: 'Flatten and sort', text: 'Tag every value with its list and use a sliding window.' },
  ],
  patterns: [
    { name: 'Track the maximum', text: 'The high end is the largest value among the current pointers.' },
    { name: 'Advance the minimum', text: 'Only moving the smallest pointer can shrink the range.' },
  ],
};
