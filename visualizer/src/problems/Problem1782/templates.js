// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Sorted degrees with two pointers.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Sorted degrees with two pointers',
  templateName: 'approach-sorted-degrees-with-two-pointers',
  title: 'Count Pairs Of Nodes',
  similarProblems: [
    { number: 1615, title: 'Maximal Network Rank', relation: 'similar_to', pattern: 'degrees plus a correction for shared edges' },
    { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'general_pattern', pattern: 'two pointers over a sorted array' },
    { number: 1761, title: 'Minimum Degree of a Connected Trio in a Graph', relation: 'general_pattern', pattern: 'degree sums with a correction for edges inside' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Many queries', text: 'Reuse the sorted degrees and count pairs for each query separately.' },
    { name: 'Multigraph', text: 'Count each repeated edge when adjusting the shared pair totals.' },
    { name: 'Strict threshold', text: 'Use greater-than instead of at-least for the pair count.' },
  ],
  patterns: [
    { name: 'Sort degrees', text: 'Sort once; then pair counts come from two pointers.' },
    { name: 'Count all pairs by degree sum', text: 'The sum of both degrees counts a shared edge twice.' },
    { name: 'Fix shared pairs', text: 'For each pair with shared edges, remove the pair if the real total is not enough.' },
  ],
};
