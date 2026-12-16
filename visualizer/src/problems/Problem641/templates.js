// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Ring buffer with two moving ends.
import { python } from './algorithm';

const SIMILAR = [
  { number: 622, title: 'Design Circular Queue', relation: 'variation_of', pattern: 'the same ring with one moving end' },
  { number: 1670, title: 'Design Front Middle Back Queue', relation: 'similar_to', pattern: 'a queue with operations at several positions' },
  { number: 232, title: 'Implement Queue using Stacks', relation: 'similar_to', pattern: 'a design with a queue interface over simple storage' },
];

export const template = {
  category: 'Design',
  pattern: 'Ring buffer with two moving ends',
  templateName: 'ring-buffer-two-ends',
  title: 'Design Circular Deque',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Doubly linked list', text: 'Use a linked list when the size is not fixed.' },
    { name: 'Size counter', text: 'Track the size to tell a full ring from an empty one.' },
  ],
  patterns: [
    { name: 'Wrap with modulo', text: 'Use index arithmetic modulo k to wrap around.' },
    { name: 'Front moves back', text: 'Insert at the front by moving the front index one step back first.' },
  ],
};
