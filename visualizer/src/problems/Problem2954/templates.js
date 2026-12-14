// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template splits the problem into independent segments, counts the orders inside each, and combines them with a multinomial.
import { python } from './algorithm';

const SIMILAR = [
  { number: 920, title: 'Number of Music Playlists', relation: 'similar_to', pattern: 'a count over orderings, built from smaller counts with a factor per choice' },
  { number: 1359, title: 'Count All Valid Pickup and Delivery Options', relation: 'similar_to', pattern: 'orderings of paired events counted by a product over positions' },
];

export const template = {
  category: 'Combinatorics',
  pattern: 'Independent segments, interleave with a multinomial',
  templateName: 'segments-multinomial',
  title: 'Count infection orders',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different segment rule', text: 'Change the factor for a segment with a different number of ends; the interleaving stays.' },
    { name: 'Modulus', text: 'Change the modulus; inverses are recomputed under it.' },
    { name: 'Return value', text: 'Return the count for each segment instead of the total.' },
  ],
  patterns: [
    { name: 'Segments are independent', text: 'Healthy runs do not affect each other, so their orders can be chosen separately.' },
    { name: 'Interleave with binomials', text: 'Merging independent orders takes a multinomial over the segment sizes.' },
    { name: 'Ends and middles differ', text: 'A segment touching the boundary has one way to be filled, while one between sick children has two.' },
  ],
};
