// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template measures the distance in both directions from the start index, around the circle, and keeps the shortest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 821, title: 'Shortest Distance to a Character', relation: 'similar_to', pattern: 'distance to the nearest match from both sides' },
  { number: 1752, title: 'Check if Array Is Sorted and Rotated', relation: 'general_pattern', pattern: 'circular indexing in a list' },
];

export const template = {
  category: 'Circular search',
  pattern: 'Scan both directions',
  templateName: 'circular-both-directions',
  title: 'Shortest distance to a target word in a circular array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'One direction', text: 'Scan one way only.' },
    { name: 'Multiple starts', text: 'Repeat the scan for each start.' },
    { name: 'Not circular', text: 'Use the distance without wrapping.' },
  ],
  patterns: [
    { name: 'Two directions', text: 'On a circle the shorter way round is one of two directions.' },
    { name: 'Circular distance', text: 'The wrap-around distance is taken modulo the length.' },
    { name: 'Linear scan', text: 'Each position is measured once.' },
  ],
};
