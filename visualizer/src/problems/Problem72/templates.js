// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix table: dp[i][j] is the cheapest way to turn the first i letters into the first j.
import { python } from './algorithm';

const SIMILAR = [
  { number: 583, title: 'Delete Operation for Two Strings', relation: 'variation_of', pattern: 'the same table with only deletions allowed' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'a prefix table where a match copies the diagonal, the same shape as edit distance' },
  { number: 712, title: 'Minimum ASCII Delete Sum for Two Strings', relation: 'variation_of', pattern: 'the same prefix table with a cost per deleted character' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Two-string prefix table',
  templateName: 'prefix-table-edit',
  title: 'Edit distance',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Costs', text: 'Give insert, delete and replace different costs; the table update picks the cheapest of the three.' },
    { name: 'Only one edit kind', text: 'Remove the replace transition to get the longest common subsequence form of the table.' },
    { name: 'Rebuild the answer', text: 'Walk back from the last cell to list the edits, instead of only returning the count.' },
  ],
  patterns: [
    { name: 'Match copies the diagonal', text: 'When the last letters are equal, no edit is needed, so the answer is the value from the diagonal cell.' },
    { name: 'Cheapest neighbour plus one', text: 'Otherwise the answer is one more than the minimum of the cell above, the cell to the left and the diagonal.' },
    { name: 'Empty prefix is the base', text: 'dp[i][0] and dp[0][j] equal the lengths, because each letter must be inserted or deleted.' },
  ],
};
