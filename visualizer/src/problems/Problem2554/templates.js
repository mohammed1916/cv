// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a greedy scan from the smallest value: take each allowed value while the running total still fits.
import { python } from './algorithm';

const SIMILAR = [
  { number: 330, title: 'Patching Array', relation: 'similar_to', pattern: 'a greedy scan from the smallest value, extending the reachable range' },
  { number: 1005, title: 'Maximize Sum Of Array After K Negations', relation: 'similar_to', pattern: 'a sorted greedy pick, taking the smallest values first' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Smallest allowed first, stop at the limit',
  templateName: 'greedy-smallest-under-limit',
  title: 'Most integers under a sum limit',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Maximum instead', text: 'Pick from the largest value down when the goal is the largest sum under a count.' },
    { name: 'Weighted items', text: 'Sort by value per cost when items have different costs; the greedy scan is the same.' },
    { name: 'Return value', text: 'Return the chosen integers instead of their count.' },
  ],
  patterns: [
    { name: 'Smallest buys the most', text: 'Each integer costs its value, so taking the smallest ones maximises how many fit.' },
    { name: 'Stop when the next does not fit', text: 'Larger values also do not fit, so the scan can stop at the first failure.' },
    { name: 'Banned values are skipped', text: 'Banned values are removed from the candidates before the scan starts.' },
  ],
};
