// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Map by id then merge',
  templateName: 'approach-map-by-id-then-merge',
  title: 'Join Two Arrays by ID',
  similarProblems: [
    { number: 2631, title: 'Group By', relation: 'similar_to', pattern: 'index records by a key in a map' },
    { number: 88, title: 'Merge Sorted Array', relation: 'similar_to', pattern: 'merge two arrays into one ordered result' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Merge rule', text: 'When both items share an id, decide which side wins for each key, for example the second array.' },
    { name: 'Deep merge', text: 'Merge nested objects key by key instead of replacing them whole.' },
  ],
  patterns: [
    { name: 'Map by id', text: 'Put every item in a map keyed by id so a match is found in one lookup.' },
    { name: 'Sort by id at the end', text: 'The result is ordered by id, so sort the merged values once after both arrays are loaded.' },
    { name: 'Unmatched items stay', text: 'An id present in only one array is copied through unchanged.' },
  ],
};
