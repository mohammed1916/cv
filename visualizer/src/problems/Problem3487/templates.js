// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sum distinct positives",
  templateName: "maximum-unique-subarray-sum-after-deletion",
  title: "Maximum Unique Subarray Sum After Deletion",
  similarProblems: [
    { number: 1695, title: 'Maximum Erasure Value', relation: 'similar_to', pattern: 'distinct values give the best sum' },
    { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best total with all-negative arrays handled' },
  ],
  code: python,
  commonChanges: [
    { name: 'Contiguous only', text: 'Without deletion, use a sliding window with a set of seen values.' },
    { name: 'Include zero', text: 'Zeros never help, so treat them like non-positive values.' },
    { name: 'Return the subarray', text: 'Keep the chosen values to return them, not only the sum.' },
  ],
  patterns: [
    { name: "Sum distinct positives", text: "Keep each distinct value once and take the sum of the positive values." },
  ],
};
