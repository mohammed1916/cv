// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps timestamped records in insertion order, cuts each stamp to the chosen unit, and compares the cut stamps to the range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 981, title: 'Time Based Key-Value Store', relation: 'similar_to', pattern: 'keeps timestamped entries in order and searches them by time' },
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'a store of entries that answers lookups by a key derived from the input' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a store kept in order, with each operation updating the record it touches' },
];

export const template = {
  category: 'Design',
  pattern: 'Ordered log with a trimmed range',
  templateName: 'ordered-log-trimmed-range',
  title: 'Design log storage system',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different unit', text: 'Add or remove a granularity name; the cut by the number of fields stays the same.' },
    { name: 'Sorted storage', text: 'Keep the logs sorted by cut stamp and binary-search the range instead of scanning.' },
    { name: 'Open range', text: 'Change the comparisons to strict bounds when the range should exclude its ends.' },
  ],
  patterns: [
    { name: 'Trim before comparing', text: 'Cutting both stamps to the same unit makes the comparison match the query.' },
    { name: 'Insertion order', text: 'Keeping ids in insertion order lets a query return ids in the order they were stored.' },
    { name: 'Text order', text: 'Fixed-width stamps compare correctly as text, so no date parsing is needed.' },
  ],
};
