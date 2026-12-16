// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Fix the first descent.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1752, title: 'Check if Array Is Sorted and Rotated', relation: 'similar_to', pattern: 'counts the places where order breaks' },
  { number: 896, title: 'Monotonic Array', relation: 'similar_to', pattern: 'checks whether a list keeps its direction' },
  { number: 75, title: 'Sort Colors', relation: 'similar_to', pattern: 'reasons about local order on an array' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Fix the first descent',
  templateName: 'fix-first-descent',
  title: 'Non-decreasing Array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count changes', text: 'Allow more than one change by counting fixes.' },
    { name: 'Strictly increasing', text: 'Treat equal neighbours as descents.' },
  ],
  patterns: [
    { name: 'Count descents', text: 'One descent can be fixed; two cannot.' },
    { name: 'Pick the cheaper fix', text: 'Look two steps back to choose between lowering and raising.' },
  ],
};
