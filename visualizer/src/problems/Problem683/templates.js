// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Day when two bulbs are k apart.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1375, title: 'Number of Times Binary String Is Prefix-Aligned', relation: 'similar_to', pattern: 'turns bulbs on one by one' },
  { number: 1562, title: 'Find Latest Group of Size M', relation: 'similar_to', pattern: 'tracks groups of lit positions over time' },
  { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'handles positions over time with array updates' },
];

export const template = {
  category: 'Array',
  pattern: 'Day when two bulbs are k apart',
  templateName: 'bulb-gap-check',
  title: 'K Empty Slots',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Window version', text: 'Slide a window over the day each bulb turns on.' },
    { name: 'Set version', text: 'Keep the lit bulbs in a sorted set and check neighbours.' },
  ],
  patterns: [
    { name: 'Day per position', text: 'Store the day on which each position turns on.' },
    { name: 'Check the edges', text: 'Only the two bulbs at the ends of a gap matter.' },
  ],
};
