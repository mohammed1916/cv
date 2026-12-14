// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is best-first search: always settle the node with the best value so far, and relax its neighbours.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1631, title: 'Path With Minimum Effort', relation: 'variation_of', pattern: 'the same best-first search, with a maximum of edge costs in place of a product' },
  { number: 778, title: 'Swim in Rising Water', relation: 'similar_to', pattern: 'a priority queue expands the cheapest frontier cell first' },
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'settle the closest node, then relax its outgoing edges' },
];

export const template = {
  category: 'Shortest Paths',
  pattern: 'Best-first settle, then relax',
  templateName: 'best-first-relax',
  title: 'Best value over a weighted path',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum instead of maximum', text: 'Flip the heap order and the comparison; the settle-then-relax loop stays.' },
    { name: 'Different combine rule', text: 'Combine values along a path with a max, a sum, or a product, as long as the rule never improves a path by adding edges.' },
    { name: 'Return value', text: 'Return the path, by storing the parent of each improved node.' },
  ],
  patterns: [
    { name: 'Settle once', text: 'A node popped with its best value is final, because later paths only multiply by numbers no larger than one.' },
    { name: 'Relax only on improvement', text: 'A neighbour is updated only when the new value is better, which keeps the heap small.' },
    { name: 'Probabilities stay in [0, 1]', text: 'Each multiplication keeps values in range, which is what makes the settle-once argument hold.' },
  ],
};
