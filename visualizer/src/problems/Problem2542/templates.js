// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1383, title: 'Maximum Performance of a Team', relation: 'similar_to', pattern: 'sort by one array, heap the best k of the other' },
  { number: 857, title: 'Minimum Cost to Hire K Workers', relation: 'similar_to', pattern: 'sort by a ratio and keep a heap of the cheapest k' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Sort by nums2 with a min heap',
  templateName: 'approach-sort-by-nums2-with-a-min-heap',
  title: 'Maximum Subsequence Score',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Different score', text: 'If the score were a sum instead of a product, the same sweep and heap apply with a different formula.' },
    { name: 'Minimum instead', text: 'To minimise, sort the other way and keep a max heap.' },
  ],
  patterns: [
    { name: 'Sort by nums2', text: 'Fix the minimum multiplier by processing nums2 from largest to smallest.' },
    { name: 'Keep best k', text: 'A min heap of k nums1 values holds the largest sum for that multiplier.' },
  ],
};
