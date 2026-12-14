// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template merges two sorted lists by key with two pointers, adding values when the keys match.
import { python } from './algorithm';

const SIMILAR = [
  { number: 21, title: 'Merge Two Sorted Lists', relation: 'variation_of', pattern: 'two pointers walk sorted lists, taking the smaller head each step' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'two linked lists walked together, combining their values at each position' },
  { number: 445, title: 'Add Two Numbers II', relation: 'similar_to', pattern: 'digit-by-digit combination of two lists, aligned from the end' },
];

export const template = {
  category: 'Linked List',
  pattern: 'Two sorted lists, merge by key',
  templateName: 'merge-sorted-by-key',
  title: 'Add two sorted term lists',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different combine', text: 'Combine matched terms with a product or a maximum instead of a sum.' },
    { name: 'Drop zeros', text: 'Skip a result whose coefficient is zero, so it does not appear in the output list.' },
    { name: 'Return value', text: 'Return the merged list, or the number of terms it has.' },
  ],
  patterns: [
    { name: 'Advance the smaller key', text: 'The smaller power cannot match anything later, so it is emitted first and its pointer moves.' },
    { name: 'Equal keys combine', text: 'When powers match, both coefficients are added and both pointers move.' },
    { name: 'Tail from the longer list', text: 'Remaining terms of the longer list are copied unchanged once the shorter list ends.' },
  ],
};
