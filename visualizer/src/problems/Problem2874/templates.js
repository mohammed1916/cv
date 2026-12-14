// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template fixes the middle index and uses the best value on each side, found by a running maximum in one pass.
import { python } from './algorithm';

const SIMILAR = [
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'a running best value from one side, combined with the current element' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'a running best kept as the scan moves, with a sign-aware rule' },
];

export const template = {
  category: 'Prefix Maximums',
  pattern: 'Fix the middle, best on each side',
  templateName: 'middle-best-on-sides',
  title: 'Best ordered triplet value',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different expression', text: 'Change the combining formula; the best-before and best-after values stay.' },
    { name: 'Four indices', text: 'Fix two middle indices and keep best values on each side; the scan grows by one level.' },
    { name: 'Return value', text: 'Return the indices of the best triplet, recorded with the running best.' },
  ],
  patterns: [
    { name: 'Best of each side', text: 'For a fixed middle, the best left and best right values are the only two inputs that matter.' },
    { name: 'Floor at zero', text: 'If every candidate is negative, the answer is zero, as the problem allows.' },
    { name: 'One pass', text: 'A running maximum from the left makes the scan linear.' },
  ],
};
