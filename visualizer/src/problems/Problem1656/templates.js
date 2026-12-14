// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an array of slots with a forward pointer that returns the filled run in order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 705, title: 'Design HashSet', relation: 'similar_to', pattern: 'a design with a fixed storage slot per key' },
  { number: 355, title: 'Design Twitter', relation: 'similar_to', pattern: 'a design over events in order' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a design with ordered state' },
];

export const template = {
  category: 'Design',
  pattern: 'Pointer over an ordered array',
  templateName: 'ordered-stream-pointer',
  title: 'Design an ordered stream',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Batch output', text: 'Return a batch of values at once.' },
    { name: 'Other storage', text: 'Store the values in a map instead of an array.' },
    { name: 'Reset', text: 'Add a reset that clears the pointer.' },
  ],
  patterns: [
    { name: 'Array of slots', text: 'Each id has a slot in an array.' },
    { name: 'Pointer moves forward', text: 'The pointer advances only while the next slot is filled.' },
    { name: 'Output in order', text: 'Values are returned in id order.' },
  ],
};
