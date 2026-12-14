// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a fast and slow pointer pair; the slow pointer stops at the middle when the fast one reaches the end.
import { python } from './algorithm';

const SIMILAR = [
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'fast and slow pointers meet inside a loop' },
  { number: 19, title: 'Remove Nth Node From End of List', relation: 'similar_to', pattern: 'a lead pointer that sets the distance' },
  { number: 143, title: 'Reorder List', relation: 'similar_to', pattern: 'finding the middle, then reversing the second half' },
];

export const template = {
  category: 'Linked list',
  pattern: 'Fast and slow pointers',
  templateName: 'fast-slow-pointers',
  title: 'Middle of the linked list',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Second middle', text: 'Choose the other middle when the list has an even length.' },
    { name: 'Count first', text: 'Walk once to count nodes, then walk half the count.' },
    { name: 'Return the middle value', text: 'Return the value rather than the node.' },
  ],
  patterns: [
    { name: 'Fast moves twice', text: 'The fast pointer moves two steps for each step of the slow pointer.' },
    { name: 'Stop at the end', text: 'When the fast pointer reaches the end, the slow pointer is at the middle.' },
    { name: 'One pass', text: 'The middle is found without knowing the length.' },
  ],
};
