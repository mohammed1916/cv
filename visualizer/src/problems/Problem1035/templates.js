// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills a longest-common-subsequence table: a match extends the diagonal, otherwise the better neighbour is taken.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1143, title: 'Longest Common Subsequence', relation: 'variation_of', pattern: 'the same table, with matches counted the same way' },
  { number: 718, title: 'Maximum Length of Repeated Subarray', relation: 'similar_to', pattern: 'the table of matching pairs, where a match extends a run' },
  { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'fills a two-dimensional table from matching or neighbouring cells' },
];

export const template = {
  category: 'Dynamic programming on sequences',
  pattern: 'Longest common subsequence table',
  templateName: 'lcs-table',
  title: 'Uncrossed lines',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Repeated subarray', text: 'Reset the run to zero on a mismatch instead of taking the neighbour maximum.' },
    { name: 'Edit cost', text: 'Replace the max with a min over the edit choices.' },
    { name: 'Return the matches', text: 'Trace back through the table to list the matched pairs.' },
  ],
  patterns: [
    { name: 'Match extends the diagonal', text: 'A matching pair adds one to the best result of the two shorter prefixes.' },
    { name: 'Otherwise the better neighbour', text: 'Without a match, the best of dropping one item from either list is kept.' },
    { name: 'Uncrossed means ordered', text: 'Non-crossing lines are exactly a common subsequence of matches.' },
  ],
};
