// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Fix the start and grow the end',
  templateName: 'problem2763-main',
  title: 'Sum of Imbalance Numbers of All Subarrays',
  similarProblems: [
    { number: 2104, title: 'Sum of Subarray Ranges', relation: 'similar_to', pattern: 'sum a statistic over every subarray' },
    { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'add a per-subarray value across all subarrays' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each start, extend the end one element at a time, tracking which values have been seen and how many adjacent gaps exist.' },
    { name: 'Different gap size', text: 'Count gaps larger than another threshold by changing the neighbour test when a value joins the set.' },
  ],
  patterns: [
    { name: 'Fix the start and grow the end', text: 'For each start, extend the end one element at a time, tracking which values have been seen and how many adjacent gaps exist.' },
    { name: 'Check both neighbours', text: 'A new value changes the gap count by looking at the value one below and one above it in the seen set.' },
    { name: 'Duplicates change nothing', text: 'A value already in the window adds no new gap, so the imbalance stays the same.' },
  ],
};
