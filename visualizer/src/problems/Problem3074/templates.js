// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template sorts the containers by size, then takes the largest first until the total is covered.
import { python } from './algorithm';

const SIMILAR = [
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'a sorted pairing that takes the largest item first and fills the rest' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'a greedy fill that stops when the load is covered' },
];

export const template = {
  category: 'Greedy with Sorting',
  pattern: 'Largest containers first until covered',
  templateName: 'largest-first-cover',
  title: 'Fewest boxes for a set of apples',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum cost', text: 'Sort by cost per unit instead of by size when boxes have prices.' },
    { name: 'Exact fit', text: 'Require the total to match exactly; the greedy order then needs a check.' },
    { name: 'Return value', text: 'Return which boxes were used, not only how many.' },
  ],
  patterns: [
    { name: 'Biggest first is best', text: 'Each box used counts once, so the fewest boxes come from the largest sizes.' },
    { name: 'Stop once covered', text: 'The loop ends as soon as the held total reaches the need.' },
    { name: 'Sort once', text: 'The sort is the only costly step; the fill is one pass.' },
  ],
};
