// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prefix and suffix averages. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2270, title: "Number of Ways to Split Array", relation: "variation_of", pattern: "running prefix against the total" },
  { number: 1480, title: "Running Sum of 1d Array", relation: "similar_to", pattern: "running prefix sum" },
  { number: 2574, title: "Left and Right Sum Differences", relation: "similar_to", pattern: "prefix and suffix sums at each index" },
];

const CODE = "def minimum_average_difference(nums):\n    n = len(nums)\n    total = sum(nums)\n    left = 0\n    best = None\n    best_index = 0\n    for i, value in enumerate(nums):\n        left += value\n        left_avg = left // (i + 1)\n        right_count = n - i - 1\n        right_avg = 0 if right_count == 0 else (total - left) // right_count\n        diff = abs(left_avg - right_avg)\n        if best is None or diff < best:\n            best = diff\n            best_index = i\n    return best_index\n";

export const template = {
  category: "Array",
  pattern: "Prefix and suffix averages",
  templateName: "prefix-suffix-averages",
  title: "Minimum Average Difference",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Floor averages", text: "Averages are integer divisions, so the floor is taken." },
    { name: "Empty right part", text: "An empty right side has average 0." },
    { name: "Tie-break", text: "The smallest index wins ties." },
  ],
  patterns: [
    { name: "Running left sum", text: "Keep a running left sum and derive the right sum from the total." },
    { name: "Compare each split", text: "Compare absolute differences at every index." },
  ],
};
