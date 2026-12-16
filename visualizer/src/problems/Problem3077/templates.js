// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: 'Open and closed state per subarray count',
  templateName: "maximum-strength-of-k-disjoint-subarrays",
  title: "Maximum Strength of K Disjoint Subarrays",
  similarProblems: [
    { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best sum of a contiguous run' },
    { number: 689, title: 'Maximum Sum of 3 Non-Overlapping Subarrays', relation: 'similar_to', pattern: 'disjoint subarrays with a fixed count' },
    { number: 188, title: 'Best Time to Buy and Sell Stock IV', relation: 'similar_to', pattern: 'DP over how many pieces used so far, open or closed' },
  ],
  code: python,
  commonChanges: [
    { name: 'Weights', text: 'Change the sign and weight of the j-th subarray to change the objective.' },
    { name: 'Overlap allowed', text: 'If subarrays may overlap, the open and closed states merge.' },
  ],
  patterns: [
    { name: 'Two states', text: 'For each count j, track a subarray that is still open and one that is closed.' },
    { name: 'Weighted gain', text: 'Each chosen subarray multiplies its sum by the sign and weight for its rank.' },
  ],
};
