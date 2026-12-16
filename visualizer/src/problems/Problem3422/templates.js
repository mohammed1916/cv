// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Median per window',
  templateName: 'approach-median-per-window',
  title: 'Minimum Operations to Make Subarray Elements Equal',
  similarProblems: [
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'the median minimises total distance' },
    { number: 480, title: 'Sliding Window Median', relation: 'similar_to', pattern: 'median of a moving window' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Sliding window', text: 'Keep two heaps or a sorted structure so the median updates as the window moves.' },
    { name: 'Other cost', text: 'For squared distance the mean replaces the median.' },
    { name: 'Fixed target', text: 'If the target is fixed, no median is needed.' },
  ],
  patterns: [],
};
