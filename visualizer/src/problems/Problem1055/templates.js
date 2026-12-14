// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks the target and, for each piece, takes as much of the source as it can in one subsequence before starting a new one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 392, title: 'Is Subsequence', relation: 'similar_to', pattern: 'the same two-pointer walk that matches characters in order' },
  { number: 792, title: 'Number of Matching Subsequences', relation: 'similar_to', pattern: 'uses the same in-order matching for many words' },
  { number: 524, title: 'Longest Word in Dictionary through Deleting', relation: 'similar_to', pattern: 'checks subsequences of a string with an in-order walk' },
];

export const template = {
  category: 'Greedy and subsequences',
  pattern: 'Greedy subsequence matching',
  templateName: 'greedy-subsequence-pieces',
  title: 'Shortest way to form string',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Lexicographic', text: 'Keep the same greedy walk and count the pieces in a different order by the target.' },
    { name: 'Impossible check', text: 'Return -1 as soon as a target character is missing from the source.' },
    { name: 'Next occurrence table', text: 'Precompute the next position of each letter to speed up the walk.' },
  ],
  patterns: [
    { name: 'Greedy longest match', text: 'Taking the longest possible match in each piece uses the fewest pieces.' },
    { name: 'Start over', text: 'When the source is used up, a new subsequence starts from the beginning.' },
    { name: 'In-order matching', text: 'Matching in order is a single pass over each string.' },
  ],
};
