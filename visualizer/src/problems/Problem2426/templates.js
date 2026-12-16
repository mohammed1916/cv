// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 327, title: "Count of Range Sum", relation: "general_pattern", pattern: "count pairs inside a value range with sorting" },
  { number: 493, title: "Reverse Pairs", relation: "general_pattern", pattern: "count qualifying pairs during a merge" },
];

const CODE = "def count_pairs(nums1, nums2, diff):\n    # count i < j with nums1[i] - nums2[i] <= nums1[j] - nums2[j] + diff\n    vals = [a - b for a, b in zip(nums1, nums2)]\n    return count_with_merge(vals, diff)   # merge sort counts as it sorts\n";

export const template = {
  category: "Merge Sort",
  pattern: "Count pairs with a merge sort",
  templateName: "merge-sort-pair-count",
  title: "Number of Pairs Satisfying Inequality",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Difference", text: "The inequality becomes one comparison on a single value." },
    { name: "Order", text: "Only earlier indices are counted for later ones." },
    { name: "Diff shift", text: "The allowed difference moves the boundary." },
  ],
  patterns: [
    { name: "Divide and conquer", text: "Count across halves while merging." },
    { name: "Sorted halves", text: "Sorted halves let a pointer count matches fast." },
    { name: "Index order", text: "Left half before right half keeps i less than j." },
  ],
};
