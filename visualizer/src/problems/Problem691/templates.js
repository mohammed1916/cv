// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: BFS over remaining letters.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1125, title: 'Smallest Sufficient Team', relation: 'similar_to', pattern: 'covers a set of needs with the fewest choices' },
  { number: 1434, title: 'Number of Ways to Wear Different Hats', relation: 'similar_to', pattern: 'uses a state over a small set of needs' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'searches states that shrink toward done' },
];

export const template = {
  category: 'Search',
  pattern: 'BFS over remaining letters',
  templateName: 'bfs-remaining-letters',
  title: 'Stickers to Spell Word',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Bitmask states', text: 'Use a bitmask over target letters instead of counts.' },
    { name: 'Memo version', text: 'Use memoized recursion over the remaining letters.' },
  ],
  patterns: [
    { name: 'State is what is left', text: 'The remaining letter counts describe each state.' },
    { name: 'First finish wins', text: 'In a level search the first time all counts reach zero is the minimum.' },
  ],
};
