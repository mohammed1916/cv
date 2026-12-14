// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template accumulates a score per target in one pass over the edges, then scans the nodes for the best with a tie rule.
import { python } from './algorithm';

const SIMILAR = [
  { number: 997, title: 'Find the Town Judge', relation: 'similar_to', pattern: 'in-degree counts over a directed graph decide the answer' },
  { number: 1791, title: 'Find Center of Star Graph', relation: 'similar_to', pattern: 'the node that appears most among the edges is found with a counter' },
  { number: 2360, title: 'Longest Cycle in a Graph', relation: 'variation_of', pattern: 'each node has one outgoing edge, so the structure is walked from each node in turn' },
];

export const template = {
  category: 'Functional Graph',
  pattern: 'Accumulate per target, then scan with a tie rule',
  templateName: 'accumulate-then-argmax',
  title: 'Node with the highest incoming score',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different score', text: 'Score each edge by another value; the accumulate step changes and the scan stays.' },
    { name: 'Lowest score', text: 'Compare with less-than instead of greater-than in the scan.' },
    { name: 'Return value', text: 'Return the score as well as the node.' },
  ],
  patterns: [
    { name: 'One edge per node', text: 'Each node has exactly one outgoing edge, which keeps the accumulate step a single pass.' },
    { name: 'Strict comparison breaks ties', text: 'Replacing the best only on a strictly higher score keeps the smallest index among equal scores.' },
    { name: 'Scores can be large', text: 'Sums of indexes can exceed a single value, so the score is kept in a wide integer type where it matters.' },
  ],
};
