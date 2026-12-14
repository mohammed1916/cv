// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the values in a max heap, lowering the largest each time, until the largest-smallest spread stops shrinking.
import { python } from './algorithm';

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'a heap that keeps the largest values at the top' },
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly takes the two largest from a max heap' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'updates a heap as values change' },
];

export const template = {
  category: 'Heaps',
  pattern: 'Max heap of halving',
  templateName: 'max-heap-halve-largest',
  title: 'Minimize deviation in array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Min deviation rule', text: 'Change which values are doubled or halved to match the rule.' },
    { name: 'Track min', text: 'Keep the smallest value separately so the spread is known at each step.' },
    { name: 'Stop early', text: 'Return once the largest value is odd.' },
  ],
  patterns: [
    { name: 'Lower the largest', text: 'Only the largest value can reduce the spread, so it is halved first.' },
    { name: 'Double once', text: 'Each odd value is doubled once at the start so both directions are open.' },
    { name: 'Stop when it cannot shrink', text: 'When the largest value is odd, halving it no longer helps.' },
  ],
};
