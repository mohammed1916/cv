// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Strings',
  pattern: 'Common prefix and suffix',
  templateName: 'prefix-suffix-match',
  title: 'Equalize strings by adding or removing characters at ends',
  similarProblems: [
    { number: 718, title: 'Maximum Length of Repeated Subarray', relation: 'similar_to', pattern: 'longest common run between two sequences' },
    { number: 583, title: 'Delete Operation for Two Strings', relation: 'similar_to', pattern: 'edit cost based on the shared part' },
  ],
  code: python,
  commonChanges: [
    { name: 'Delete only', text: 'If only deletions are allowed, the cost uses the longest common subsequence instead.' },
    { name: 'Edit cost', text: 'Charge a different price for adding and removing.' },
  ],
  patterns: [
    { name: 'Longest shared run', text: 'Use a DP table of matching suffixes to find the longest common substring.' },
    { name: 'Cost', text: 'Remove the rest of one string and add the rest of the other.' },
  ],
};
