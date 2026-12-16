// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Grow the square by distance rings',
  templateName: 'problem3143-main',
  title: 'Maximum Points Inside the Square',
  similarProblems: [
    { number: 973, title: 'K Closest Points to Origin', relation: 'similar_to', pattern: 'order points by distance' },
    { number: 1266, title: 'Minimum Time Visiting All Points', relation: 'similar_to', pattern: 'Chebyshev distance on a grid' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other shape', text: 'For a circle, use squared distance instead of the larger coordinate.' },
    { name: 'Duplicate tags', text: 'If repeated tags are allowed, stop only on conflicts with a different rule.' },
  ],
  patterns: [
    { name: 'Ring by ring', text: 'Order points by the larger of the two absolute coordinates.' },
    { name: 'Stop at repeat', text: 'Stop before the first ring that adds a letter already inside.' },
  ],
};
