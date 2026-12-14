// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a fixed-size sliding window that adds the entering value and removes the leaving value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 643, title: 'Maximum Average Subarray I', relation: 'variation_of', pattern: 'a fixed-size window sum over the array' },
  { number: 1343, title: 'Number of Sub-arrays of Size K and Average Greater Than or Equal to Threshold', relation: 'similar_to', pattern: 'a fixed window compared with a bound' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'a window that grows and shrinks around a sum' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Fixed window sum',
  templateName: 'fixed-window-sum',
  title: 'Diet plan performance',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Variable size', text: 'Use a window that grows until the sum reaches a bound.' },
    { name: 'Other bounds', text: 'Change the lower and upper bounds that score a window.' },
    { name: 'Prefix sums', text: 'Use prefix sums for many window queries.' },
  ],
  patterns: [
    { name: 'Slide one value', text: 'Each step adds the new value and removes the old one.' },
    { name: 'Compare the window sum', text: 'A window is scored against the lower and upper bounds.' },
    { name: 'One pass', text: 'The total cost is linear in the length.' },
  ],
};
