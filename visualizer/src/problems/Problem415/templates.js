// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is right-to-left digit addition with a single carry value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'addition from the least significant digit with a carry' },
  { number: 66, title: 'Plus One', relation: 'similar_to', pattern: 'carry propagation from the right' },
  { number: 43, title: 'Multiply Strings', relation: 'similar_to', pattern: 'digit arithmetic on decimal strings' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Digit-by-digit addition with carry',
  templateName: 'digit-carry-addition',
  title: 'Add strings',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other base', text: 'Replace the 10 with the base and convert each digit value; the carry rule is the same.' },
    { name: 'Subtraction', text: 'Use a borrow instead of a carry, with a sign check.' },
    { name: 'Linked list digits', text: 'Walk two lists the same way and build the answer node by node.' },
  ],
  patterns: [
    { name: 'Pointers from the end', text: 'Two indices start at the last digits and move left together.' },
    { name: 'Carry is 0 or 1', text: 'The sum of two digits and a carry is at most 19, so the carry is a single bit.' },
    { name: 'Final carry', text: 'If a carry is left after both strings end, it becomes the leading digit.' },
  ],
};
