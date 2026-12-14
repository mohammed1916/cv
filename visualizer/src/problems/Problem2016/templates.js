// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single scan that keeps the smallest value seen so far and the best difference to it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'a running minimum with a best difference' },
  { number: 122, title: 'Best Time to Buy and Sell Stock II', relation: 'variation_of', pattern: 'a running comparison with the previous value' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a running best over prefix values' },
];

export const template = {
  category: 'Array',
  pattern: 'Running minimum scan',
  templateName: 'running-min-difference',
  title: 'Maximum difference between increasing elements',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Strict increase', text: 'Require a strict increase so equal values are not counted.' },
    { name: 'Return the index', text: 'Return the pair positions instead of the value.' },
    { name: 'Other direction', text: 'Track a running maximum from the right.' },
  ],
  patterns: [
    { name: 'Keep the smallest so far', text: 'The best difference ends at the current value minus the smallest earlier value.' },
    { name: 'Update the minimum after the check', text: 'The current value is compared with earlier values before it becomes a new minimum.' },
    { name: 'One pass', text: 'The scan is linear.' },
  ],
};
