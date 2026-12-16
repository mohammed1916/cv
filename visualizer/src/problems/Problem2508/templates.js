// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the parity check: a graph can get all even degrees by adding at most two edges when it has at most four odd nodes.

import { python } from './algorithm';

const SIMILAR = [
  { number: 2097, title: 'Valid Arrangement of Pairs', relation: 'general_pattern', pattern: 'degree parity decides whether an Euler path exists' },
  { number: 332, title: 'Reconstruct Itinerary', relation: 'general_pattern', pattern: 'odd-degree vertices mark path endpoints' },
];

export const template = {
  category: 'Graphs',
  pattern: 'Degree parity and a small case split',
  templateName: 'odd-degree-parity',
  title: 'Add a few edges so every node has even degree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Edge cap', text: 'Change the number of allowed additions and the odd-count cut-off to match.' },
    { name: 'Multi-edges', text: 'Allow repeated pairs by dropping the adjacency check when the rules permit them.' },
    { name: 'Directed graphs', text: 'Count in-degree and out-degree separately when edges have direction.' },
  ],
  patterns: [
    { name: 'Count the odd nodes', text: 'Only odd-degree nodes need a new edge.' },
    { name: 'Few odd nodes, direct answer', text: 'Beyond a small count the answer is already known.' },
    { name: 'No duplicate edges', text: 'A new edge must not repeat an existing pair when duplicates are not allowed.' },
  ],
};
