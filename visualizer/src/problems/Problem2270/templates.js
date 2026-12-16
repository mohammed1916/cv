// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: running prefix against total. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2256, title: "Minimum Average Difference", relation: "variation_of", pattern: "prefix and suffix at each split" },
  { number: 1480, title: "Running Sum of 1d Array", relation: "similar_to", pattern: "running prefix sum" },
  { number: 2574, title: "Left and Right Sum Differences", relation: "similar_to", pattern: "left and right sums at each index" },
];

const CODE = "def ways_to_split(nums):\n    total = sum(nums)\n    left = 0\n    count = 0\n    for i in range(len(nums) - 1):\n        left += nums[i]\n        right = total - left\n        if left >= right:\n            count += 1\n    return count\n";

export const template = {
  category: "Array",
  pattern: "Running prefix against total",
  templateName: "running-prefix-total",
  title: "Number of Ways to Split Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Split point", text: "A split is valid when the left sum is at least the right sum." },
    { name: "Last index", text: "The final element cannot be a split point." },
    { name: "Negative values", text: "Values can be negative, so the comparison is on sums not counts." },
  ],
  patterns: [
    { name: "Total minus prefix", text: "The suffix sum is the total minus the running prefix." },
    { name: "Single pass", text: "One pass with a running sum counts valid splits." },
  ],
};
