// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Geometry',
  pattern: 'Filter then take the best',
  templateName: "best-reachable-tower",
  title: "Best Reachable Tower",
  similarProblems: [
    { number: 1779, title: 'Find Nearest Point That Has the Same X or Y Coordinate', relation: 'similar_to', pattern: 'filter points by a rule, then choose the best' },
    { number: 973, title: 'K Closest Points to Origin', relation: 'similar_to', pattern: 'compare points by Manhattan or Euclidean distance' },
  ],
  code: python,
  commonChanges: [
    { name: 'Euclidean radius', text: 'Compare squared distances to a squared radius instead of Manhattan sums.' },
    { name: 'Different tie-break', text: 'Change the comparison order of coordinates in the tie-break.' },
  ],
  patterns: [
    { name: 'Filter first', text: 'Keep only towers whose distance to the center is within the radius.' },
    { name: 'Edge case', text: 'If no tower is in range, return the sentinel answer.' },
  ],
};
