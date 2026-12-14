// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the two smallest candidates seen so far: a value above the second candidate completes an increasing triple.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'keeps the smallest tail of each length, the same kind of running minimum' },
  { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'a greedy pass that keeps the smallest end seen so far' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'a greedy choice that keeps the smallest boundary to leave room for later items' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Track two smallest candidates',
  templateName: 'two-smallest-candidates',
  title: 'Increasing triplet subsequence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Length k', text: 'For an increasing subsequence of length k, keep the smallest tail for each length; this template is the k equal three case.' },
    { name: 'Non-strict', text: 'Change the comparison to allow equal values, which moves the candidate updates to less than or equal tests.' },
    { name: 'Triple output', text: 'Store the indices of the two candidates so the triple can be returned.' },
  ],
  patterns: [
    { name: 'Keep the best prefix', text: 'Only the smallest value and the smallest value with a smaller value before it are needed to decide the question.' },
    { name: 'One pass', text: 'Each value updates the two candidates once.' },
    { name: 'Constant space', text: 'Two numbers are enough, so the extra space does not grow with the input.' },
  ],
};
