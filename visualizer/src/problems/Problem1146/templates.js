// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 981, title: 'Time Based Key-Value Store', relation: 'similar_to', pattern: 'versioned history with binary search' },
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'versioned history with binary search' },
];

export const template = {
  category: 'Design',
  pattern: 'Versioned history with binary search',
  templateName: 'snapshot-history',
  title: 'Snapshot Array',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Storage', text: 'Keep per-index histories instead of copying the whole array on each snapshot.' },
    { name: 'Lookup', text: 'Binary search for the last version at or before the requested id.' },
  ],
  patterns: [
    { name: 'Append-only history', text: 'Only write a new entry when the value changes after a snapshot.' },
    { name: 'Binary search on version', text: 'Histories are sorted by snapshot id.' },
  ],
};
