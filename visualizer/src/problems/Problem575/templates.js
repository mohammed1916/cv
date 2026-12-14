// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the distinct kinds in one pass with a set, then caps the count at half the items.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'counts each kind in a set or map, then compares the counts' },
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'uses a set to keep only distinct values' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set of seen values, stopping at the first repeat' },
];

export const template = {
  category: 'Hashing',
  pattern: 'Distinct count capped at half',
  templateName: 'distinct-count-capped',
  title: 'Distribute candies',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other share', text: 'Cap the count at a different fraction of the items, keeping the distinct count.' },
    { name: 'Count of each kind', text: 'Keep the counts in a map if the amount per kind matters.' },
    { name: 'Sorted input', text: 'With sorted types, count the distinct runs in one scan instead of using a set.' },
  ],
  patterns: [
    { name: 'Distinct kinds limit', text: 'No more kinds can be eaten than exist, so the distinct count is the first limit.' },
    { name: 'Share limit', text: 'Alice eats at most half, so the second limit is n divided by two.' },
    { name: 'Take the smaller limit', text: 'The answer is the smaller of the two limits.' },
  ],
};
