// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template sorts the values, then fills each group greedily from its smallest value until the spread would exceed the limit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1200, title: 'Minimum Absolute Difference', relation: 'similar_to', pattern: 'after sorting, the answer is found in one scan of neighbouring pairs' },
  { number: 1296, title: 'Divide Array in Sets of K Consecutive Numbers', relation: 'similar_to', pattern: 'sorted values are taken greedily from the smallest, forming groups of a fixed shape' },
  { number: 1846, title: 'Maximum Element After Decreasing and Rearranging', relation: 'similar_to', pattern: 'after sorting, each value is capped by its position, so a greedy pass decides the answer' },
];

export const template = {
  category: 'Greedy with Sorting',
  pattern: 'Sort, then extend each group while it fits',
  templateName: 'sort-greedy-window-groups',
  title: 'Fewest groups within a spread',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different spread rule', text: 'Change the test for joining a group; the sorted greedy scan stays.' },
    { name: 'Minimum group size', text: 'Only close a group when it reaches a size; the scan order is the same.' },
    { name: 'Return value', text: 'Return the groups themselves, by recording the start of each one.' },
  ],
  patterns: [
    { name: 'Sorted groups are contiguous', text: 'In sorted order, a group that fits is always a block of neighbours, so a scan decides the groups.' },
    { name: 'Start from the smallest', text: 'Starting a group at its smallest value is never worse, because it leaves the most room.' },
    { name: 'Greedy is safe here', text: 'Closing a group as late as possible cannot increase the number of groups.' },
  ],
};
