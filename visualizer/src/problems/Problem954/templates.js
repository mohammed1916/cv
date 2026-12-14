// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a count table processed in a fixed order: each value is matched with its partner, and the counts are consumed.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1636, title: 'Sort Array by Increasing Frequency', relation: 'similar_to', pattern: 'count each value, then order the work by those counts' },
  { number: 2007, title: 'Find Original Array From Doubled Array', relation: 'variation_of', pattern: 'the same doubling rule, but the original array must be rebuilt' },
  { number: 870, title: 'Advantage Shuffle', relation: 'similar_to', pattern: 'a sorted order decides which value covers which, with counts tracking what is used' },
];

export const template = {
  category: 'Counting and Greedy',
  pattern: 'Count, process in order, consume partners',
  templateName: 'count-greedy-pair',
  title: 'Pair values with their doubles',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different partner rule', text: 'Pair with x + k or x // 2 instead of 2x; the processing order changes with the rule.' },
    { name: 'Groups of three', text: 'Consume three values per group; the count table stays, the consumption step grows.' },
    { name: 'Return value', text: 'Return the pairs, or only the answer; the count pass is the same.' },
  ],
  patterns: [
    { name: 'Smallest first is forced', text: 'The smallest magnitude has no smaller partner, so it must be the lower half of its pair.' },
    { name: 'Counts, not lists', text: 'A count per value replaces a list of remaining elements, so each step is one lookup.' },
    { name: 'Zero is its own partner', text: 'Zero pairs with zero, so its count must be even; this is a special case of the same rule.' },
  ],
};
