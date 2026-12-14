// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template measures the distance in both directions from the start index, around the circle, and keeps the shortest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a search for a value in a list' },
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
