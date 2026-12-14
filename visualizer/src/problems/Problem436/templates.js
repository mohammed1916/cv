// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted list of start values with a binary search for the first start at or after each end.
import { python } from './algorithm';

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sorting intervals by an endpoint before scanning them' },
  { number: 252, title: 'Meeting Rooms', relation: 'similar_to', pattern: 'interval endpoints sorted for a scan' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'binary search for the first value at or above a target' },
];

export const template = {
  category: 'Binary search',
  pattern: 'Smallest start at or after a point',
  templateName: 'sorted-start-search',
  title: 'Find right interval',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Largest end', text: 'Find the interval with the largest start instead.' },
    { name: 'Count overlaps', text: 'Count how many intervals start before a point instead of picking one.' },
    { name: 'Two-pointer version', text: 'Sort both lists and advance one pointer, since each query is monotone.' },
  ],
  patterns: [
    { name: 'Sort starts with indices', text: 'Keep each interval index with its start so the answer can be reported in input order.' },
    { name: 'First start at or after the end', text: 'Binary search finds the smallest start that is not less than the current end.' },
    { name: 'No match is -1', text: 'If no start is large enough, the answer is -1 for that interval.' },
  ],
};
