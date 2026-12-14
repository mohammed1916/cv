// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template relaxes every pair through each pivot in turn, so after the last pivot the table holds all shortest distances.
import { python } from './algorithm';

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'shortest distances from one source, relaxed along each edge' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'a bounded number of relaxation rounds instead of a full pivot loop' },
  { number: 1514, title: 'Path with Maximum Probability', relation: 'variation_of', pattern: 'the same relaxation, with products of probabilities in place of sums of distances' },
];

export const template = {
  category: 'Shortest Paths',
  pattern: 'Relax every pair through each pivot',
  templateName: 'pivot-relax-all-pairs',
  title: 'Shortest distances between all pairs',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different cost', text: 'Change how two legs combine; the pivot loop stays the same.' },
    { name: 'Count within a limit', text: 'After the table is final, count the entries under the threshold, as this problem does.' },
    { name: 'Return value', text: 'Return the best city, or the full table; the relaxation does not change.' },
  ],
  patterns: [
    { name: 'Pivot order is the proof', text: 'After pivot k, the table is correct for paths using only pivots up to k, so the last pivot finishes the job.' },
    { name: 'Diagonal starts at zero', text: 'A city is at distance zero from itself, which is why the diagonal is set first.' },
    { name: 'Ties follow the index', text: 'When counts tie, the larger index wins, so the answer is a fixed rule rather than a search order.' },
  ],
};
