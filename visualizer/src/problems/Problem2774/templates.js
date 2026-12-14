// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template narrows a half-open range by comparing its middle, so a boundary search finds the first or last match.
import { python } from './algorithm';

const SIMILAR = [
  { number: 34, title: 'Find First and Last Position of Element in Sorted Array', relation: 'variation_of', pattern: 'the same boundary search, run once for each end of the matching range' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'the first position where the value could be placed, found by the same narrowing' },
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'a half-open range shrinks until it is empty or holds the value' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Half-open range, boundary by comparison',
  templateName: 'half-open-boundary-search',
  title: 'Last index in a sorted array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'First index', text: 'Use the first position past the target minus one for the lower bound; the loop shape is the same.' },
    { name: 'Missing value', text: 'Return the insert position when the value is absent, instead of minus one.' },
    { name: 'Return value', text: 'Return the count of the target, by subtracting the first index from the last.' },
  ],
  patterns: [
    { name: 'Half-open ranges', text: 'A range that excludes its upper end makes the empty range easy to recognise.' },
    { name: 'Boundary by one step', text: 'The last match is one step before the first position past the target.' },
    { name: 'Check the candidate', text: 'After the boundary is found, one comparison confirms the value is really present.' },
  ],
};
