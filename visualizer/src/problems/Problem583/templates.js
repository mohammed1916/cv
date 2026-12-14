// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'DP',
  pattern: 'Longest common subsequence table',
  templateName: 'problem583-main',
  title: 'Delete Operation for Two Strings',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'The characters kept form a common subsequence, so the answer is m + n minus twice the longest common subsequence length.' },
  ],
  patterns: [
    { name: 'Longest common subsequence table', text: 'The characters kept form a common subsequence, so the answer is m + n minus twice the longest common subsequence length.' },
  ],
};
