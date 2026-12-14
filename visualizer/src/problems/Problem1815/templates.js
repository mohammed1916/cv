// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template orders the groups, then uses a bitmask of the batch remainders to memoise which ones are still fresh.
import { python } from './algorithm';

const SIMILAR = [
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'a bitmask over items placed so far' },
  { number: 1723, title: 'Find Minimum Time to Finish All Jobs', relation: 'similar_to', pattern: 'assigns items to groups with a bitmask state' },
  { number: 847, title: 'Shortest Path Visiting All Nodes', relation: 'similar_to', pattern: 'a bitmask of handled items' },
];

export const template = {
  category: 'Bitmask DP',
  pattern: 'Greedy plus memoised states',
  templateName: 'bitmask-greedy-memo',
  title: 'Maximum number of groups getting fresh donuts',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different batch size', text: 'Change the modulus; the remainder states stay the same.' },
    { name: 'Count only', text: 'Return the count of groups without the order.' },
    { name: 'Greedy skip', text: 'Skip batches of the same remainder before the search.' },
  ],
  patterns: [
    { name: 'Remainder is the state', text: 'Only the remainder of the start offset matters.' },
    { name: 'Pair opposite remainders', text: 'Groups with complementary remainders are paired greedily.' },
    { name: 'Memo the rest', text: 'The rest of the groups is memoised by the remaining counts.' },
  ],
};
