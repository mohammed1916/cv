// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sum map to last node' },
  { number: 83, title: 'Remove Duplicates from Sorted List', relation: 'similar_to', pattern: 'prefix sum map to last node' },
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'prefix sum map to last node' },
];

export const template = {
  category: 'Prefix Sum',
  pattern: 'Prefix sum map to last node',
  templateName: 'prefix-sum-last-node',
  title: 'Remove Zero Sum Consecutive Nodes from Linked List',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Target sum', text: 'Use a different target instead of zero.' },
    { name: 'Structure', text: 'Apply the same idea to an array instead of a linked list.' },
  ],
  patterns: [
    { name: 'Prefix map', text: 'Store the last node for each running total.' },
    { name: 'Dummy head', text: 'Add a head sentinel so a zero-sum prefix can be deleted.' },
  ],
};
