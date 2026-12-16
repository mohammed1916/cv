// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def minimize_maximum(nums):\n    def fits(limit):\n        total = 0\n        for i, value in enumerate(nums):\n            total += value\n            if total > limit * (i + 1):\n                return False\n        return True\n\n    low, high = 0, max(nums)\n    while low < high:\n        mid = (low + high) // 2\n        if fits(mid):\n            high = mid\n        else:\n            low = mid + 1\n    return low\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "minimize-maximum-of-array",
  title: "Minimize Maximum of Array",
  similarProblems: [
    { number: 410, title: "Split Array Largest Sum", relation: "similar_to", pattern: "binary search on the answer" },
    { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: "similar_to", pattern: "feasibility check for a limit" },
    { number: 875, title: "Koko Eating Bananas", relation: "similar_to", pattern: "search the smallest value that works" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Closed form", text: "Take the maximum over prefixes of ceil(sum divided by length)." },
    { name: "Direction", text: "Operations only move value to the left." },
  ],
  patterns: [
    { name: "Binary search", text: "Search the largest allowed value." },
    { name: "Prefix check", text: "Every prefix sum must be at most limit times prefix length." },
  ],
};
