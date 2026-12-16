// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1685, title: 'Sum of Absolute Differences in a Sorted Array', relation: 'similar_to', pattern: 'sorted array with prefix sums on both sides' },
  { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'sum of distances to one target value' },
];

export const template = {
  category: 'Array',
  pattern: 'Sort and prefix sums',
  templateName: 'approach-sort-and-prefix-sums',
  title: 'Minimum Operations to Make All Array Elements Equal',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'One query', text: 'With a single query, skip the binary search and total directly.' },
    { name: 'Other cost', text: 'A squared cost replaces the prefix sum with prefix squares.' },
  ],
  patterns: [
    { name: 'Sort then split', text: 'Sort the values and find the position that splits at the query.' },
    { name: 'Prefix sums', text: 'Left and right costs come from prefix sums of the sorted array.' },
  ],
};
