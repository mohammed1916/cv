// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 539, title: 'Minimum Time Difference', relation: 'similar_to', pattern: 'sort then neighbour gaps' },
  { number: 164, title: 'Maximum Gap', relation: 'similar_to', pattern: 'sort then neighbour gaps' },
  { number: 561, title: 'Array Partition', relation: 'similar_to', pattern: 'sort then neighbour gaps' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Sort then neighbour gaps',
  templateName: 'sort-neighbour-gaps',
  title: 'Minimum Absolute Difference',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Objective', text: 'Pick the max gap instead of the min.' },
    { name: 'Output', text: 'Return pairs or only the gap.' },
  ],
  patterns: [
    { name: 'Adjacent after sort', text: 'Closest values are neighbours.' },
    { name: 'Collect ties', text: 'Reset the list on a smaller gap.' },
  ],
};
