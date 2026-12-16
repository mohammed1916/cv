// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'DP over reachable totals',
  templateName: 'problem3543-main',
  title: 'Maximum Weighted K-Edge Path',
  similarProblems: [
    { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'limit on edges used' },
    { number: 1514, title: 'Path with Maximum Probability', relation: 'similar_to', pattern: 'best value over paths' },
  ],
  code: python,
  commonChanges: [
    { name: 'Less than t', text: 'Test the bound before storing; values at or over t are dropped.' },
    { name: 'Smaller graph', text: 'Use a set per (node, steps) state to remove duplicates.' },
    { name: 'Minimum weight', text: 'Keep the smallest total instead of the largest.' },
  ],
  patterns: [
    { name: 'DP over reachable totals', text: 'Track reachable total weights for each node and step count.' },
  ],
};
