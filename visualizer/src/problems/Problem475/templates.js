// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the houses and the heaters, then moves a heater pointer so each house uses its nearest heater.
import { python } from './algorithm';

const SIMILAR = [
  { number: 658, title: 'Find K Closest Elements', relation: 'similar_to', pattern: 'finds the nearest values on a sorted line by moving a window or a pointer' },
  { number: 2300, title: 'Successful Pairs of Spells and Potions', relation: 'similar_to', pattern: 'sorts one list and searches it for each item of the other' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'locates the first position at or after a value in a sorted list' },
];

export const template = {
  category: 'Binary search and two pointers',
  pattern: 'Sort, nearest on a line',
  templateName: 'sorted-nearest-pointer',
  title: 'Heaters',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Binary search per house', text: 'Find the nearest heater with a binary search for each house instead of moving one pointer.' },
    { name: 'Two dimensions', text: 'Nearness in two dimensions needs a different structure; this template relies on one line.' },
    { name: 'Unsorted heaters', text: 'Sort the heaters first; the pointer scan is unchanged.' },
  ],
  patterns: [
    { name: 'Nearest heater only', text: 'On a line, the nearest heater for a house is one of the two heaters around it.' },
    { name: 'Pointer never goes back', text: 'Houses are visited in order, so the heater pointer only moves forward.' },
    { name: 'Largest gap decides', text: 'The answer is the largest distance from any house to its nearest heater.' },
  ],
};
