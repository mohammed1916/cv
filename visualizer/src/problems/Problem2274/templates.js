// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template sorts the marked points and measures the gaps between neighbours, with sentinels at both ends.
import { python } from './algorithm';

const SIMILAR = [
  { number: 228, title: 'Summary Ranges', relation: 'similar_to', pattern: 'a sorted list is split wherever consecutive values stop being consecutive' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'the gaps in a range identify what is missing' },
];

export const template = {
  category: 'Sorting and Gaps',
  pattern: 'Sort the marks, measure gaps with sentinels',
  templateName: 'sorted-gap-runs',
  title: 'Longest run between marks',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different range', text: 'Change the bounds; the sentinels move with them and the gap rule stays.' },
    { name: 'Return the run', text: 'Return the start and end of the longest run instead of its length.' },
    { name: 'Count runs', text: 'Count the gaps above a size instead of taking the largest.' },
  ],
  patterns: [
    { name: 'Sorting turns runs into gaps', text: 'After sorting, a run is the distance between two neighbours, so no scan of the range is needed.' },
    { name: 'Sentinels remove special cases', text: 'Adding a point just outside each end makes the first and last runs use the same formula.' },
    { name: 'Length is the gap minus one', text: 'Between marks at a and b, the run of free floors has b minus a minus one floors.' },
  ],
};
