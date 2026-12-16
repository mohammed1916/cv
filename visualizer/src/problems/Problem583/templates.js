// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Longest common subsequence table.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1143, title: 'Longest Common Subsequence', relation: 'variation_of', pattern: 'builds the same table and returns its last cell' },
  { number: 712, title: 'Minimum ASCII Delete Sum for Two Strings', relation: 'similar_to', pattern: 'weights each deletion by its character value' },
  { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'fills a two-string table with a cost per move' },
];

export const template = {
  category: 'DP',
  pattern: 'Longest common subsequence table',
  templateName: 'lcs-table-deletions',
  title: 'Delete Operation for Two Strings',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Weighted cost', text: 'Add character values to the table instead of counting each deletion as one.' },
    { name: 'Rolling row', text: 'Keep only the previous row to save memory.' },
  ],
  patterns: [
    { name: 'Prefix table', text: 'dp[i][j] covers the first i and j characters of the two strings.' },
    { name: 'Match or drop', text: 'Equal characters extend the diagonal; otherwise take the better neighbour.' },
  ],
};
