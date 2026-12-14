// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template walks the input once, calls a test on each element with its index, and keeps the elements that pass in order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2635, title: 'Apply Transform Over Each Element in Array', relation: 'variation_of', pattern: 'the same single pass over the array, with a callback applied per element' },
  { number: 2625, title: 'Flatten Deeply Nested Array', relation: 'similar_to', pattern: 'a recursive walk that keeps the elements that reach the depth limit' },
  { number: 2626, title: 'Array Reduce Transformation', relation: 'similar_to', pattern: 'a callback called once per element with the running value' },
];

export const template = {
  category: 'Array Callbacks',
  pattern: 'One pass, callback per element, keep the truthy',
  templateName: 'callback-filter-pass',
  title: 'Keep elements a test accepts',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different callback signature', text: 'Pass more arguments to the callback; the loop stays the same.' },
    { name: 'Map instead of filter', text: 'Keep the callback result rather than the element, which changes only the append.' },
    { name: 'Return value', text: 'Return the count of kept elements, or stop at the first match.' },
  ],
  patterns: [
    { name: 'Order is kept', text: 'Kept elements are appended in the order the scan meets them.' },
    { name: 'Truthy, not true', text: 'The test accepts any truthy result, so a non-boolean answer still keeps the element.' },
    { name: 'Index is the position', text: 'The index passed to the callback is the position in the input, not in the output.' },
  ],
};
