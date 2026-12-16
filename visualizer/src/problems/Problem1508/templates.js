// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// All subarray sums sorted.
import { python } from './algorithm';

const SIMILAR = [
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "sums of contiguous slices" },
  { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: 'similar_to', pattern: "order among generated sums" },
  { number: 719, title: "Find K-th Smallest Pair Distance", relation: 'similar_to', pattern: "order among generated pair values" },
];

export const template = {
  category: "Sorting",
  pattern: "All subarray sums sorted",
  templateName: "sorted-subarray-sums",
  title: "Range Sum of Sorted Subarray Sums",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Large input", text: "Use a heap or binary search in place of the full list." },
    { name: "Product", text: "Use products of subarrays instead of sums." },
  ],
  patterns: [
    { name: "Enumerate sums", text: "Two loops give each contiguous sum." },
    { name: "Slice by rank", text: "Add only the ranks inside the range." },
  ],
};
