// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'circular prefix distance' },
  { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'circular prefix distance' },
];

export const template = {
  category: 'Prefix Sum',
  pattern: 'Circular prefix distance',
  templateName: 'circular-prefix-distance',
  title: 'Distance Between Bus Stops',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Direction', text: 'Compute one direction and subtract from the total for the other.' },
    { name: 'Order', text: 'Swap the stops so start is before destination.' },
  ],
  patterns: [
    { name: 'Prefix sums', text: 'Sum the edges between two indices.' },
    { name: 'Complement route', text: 'The other way round is total minus the first.' },
  ],
};
