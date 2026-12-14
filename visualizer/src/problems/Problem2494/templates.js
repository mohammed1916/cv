// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template sorts intervals by start, then extends the current merged interval while the next one overlaps it.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'variation_of', pattern: 'sort by start, then extend the current interval while the next one overlaps it' },
  { number: 57, title: 'Insert Interval', relation: 'similar_to', pattern: 'intervals before, overlapping and after the new one are handled in one ordered pass' },
  { number: 1288, title: 'Remove Covered Intervals', relation: 'similar_to', pattern: 'sorted intervals compared with the furthest end seen so far' },
];

export const template = {
  category: 'Intervals',
  pattern: 'Sort by start, extend while overlapping',
  templateName: 'sort-merge-intervals',
  title: 'Merge overlapping events per group',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Touching counts as overlap', text: 'Change the overlap test to start less than or equal to the current end, which merges adjacent days too.' },
    { name: 'Per group', text: 'Partition by the group key before merging; the merge logic is unchanged.' },
    { name: 'Return value', text: 'Return the count of merged events, or the total covered days.' },
  ],
  patterns: [
    { name: 'Sort decides the scan', text: 'After sorting by start, an interval can only overlap the current merged one, so one pass is enough.' },
    { name: 'Extend the end', text: 'The merged end is the largest end seen, so an interval inside the current one does not shrink it.' },
    { name: 'Boundary rule', text: 'Whether touching ranges merge is a rule that must be stated, since it changes the count.' },
  ],
};
