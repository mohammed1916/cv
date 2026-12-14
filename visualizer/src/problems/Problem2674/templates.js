// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template uses a slow and a fast pointer to find the middle of a list, then rewires each half to close on itself.
import { python } from './algorithm';

const SIMILAR = [
  { number: 876, title: 'Middle of the Linked List', relation: 'similar_to', pattern: 'a slow and a fast pointer find the middle in one walk' },
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'pointers moving at two speeds around a ring' },
];

export const template = {
  category: 'Linked List',
  pattern: 'Slow and fast pointers find the cut',
  templateName: 'middle-cut-circular',
  title: 'Split a circular list in two',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three parts', text: 'Find two cut points with pointers at different speeds; the rewiring repeats per part.' },
    { name: 'Uneven split', text: 'Choose which half takes the extra node; the cut position is the only line that changes.' },
    { name: 'Return value', text: 'Return the heads of the two lists, or their lengths.' },
  ],
  patterns: [
    { name: 'Count first, then walk', text: 'Counting the nodes once gives the cut position, so the second walk stops in the right place.' },
    { name: 'Close each half', text: 'Each half is made circular by pointing its last node back at its first.' },
    { name: 'In place', text: 'Only next pointers change, so the extra space is constant.' },
  ],
};
