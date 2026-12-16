// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prefix sum with first occurrence. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 53, title: "Maximum Subarray", relation: "similar_to", pattern: "best subarray ending at each index" },
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix sums in a map" },
];

const CODE = "def maximum_good_subarray_sum(nums, k):\n    lowest = {}\n    best = None\n    prefix = 0\n    for value in nums:\n        if value not in lowest or prefix < lowest[value]:\n            lowest[value] = prefix\n        for target in (value - k, value + k):\n            if target in lowest:\n                candidate = prefix + value - lowest[target]\n                if best is None or candidate > best:\n                    best = candidate\n        prefix += value\n    return 0 if best is None else best\n";

export const template = {
  category: "Array",
  pattern: "Prefix sum with first occurrence",
  templateName: "prefix-first-occurrence",
  title: "Maximum Good Subarray Sum",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Good subarray", text: "A good subarray starts and ends with values differing by k." },
    { name: "Best sum", text: "The answer is the largest sum among good subarrays." },
    { name: "None", text: "If none is good, the answer is 0." },
  ],
  patterns: [
    { name: "Prefix sums", text: "Use prefix sums to get any subarray sum." },
    { name: "First occurrence", text: "Store the smallest prefix for each value." },
  ],
};
