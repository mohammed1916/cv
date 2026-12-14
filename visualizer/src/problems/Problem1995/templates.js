// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts every pair sum in a map, then looks up the complementary sum for each pair.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a map of earlier values to find the complement' },
  { number: 454, title: '4Sum II', relation: 'variation_of', pattern: 'the same pair-sum map over two lists' },
  { number: 15, title: '3Sum', relation: 'similar_to', pattern: 'uses sums of pairs to match a target' },
];

export const template = {
  category: 'Counting pairs',
  pattern: 'Pair-sum table then lookup',
  templateName: 'pair-sum-table-lookup',
  title: 'Count special quadruplets',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other target', text: 'Change the required sum in the lookup.' },
    { name: 'Distinct indices', text: 'Skip pairs that share an index.' },
    { name: 'Larger tuples', text: 'Build the table over more items.' },
  ],
  patterns: [
    { name: 'Split into two pairs', text: 'Summing pairs makes the four-way check a two-way lookup.' },
    { name: 'Count the complement', text: 'Each pair adds the count of its complement.' },
    { name: 'Quadratic work', text: 'Each pair is seen once.' },
  ],
};
