// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: partition with a window of spread. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1438, title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit", relation: "similar_to", pattern: "monotonic deques bound the spread" },
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "window extremes" },
];

const CODE = "def count_partitions(nums, k):\n    mod = 1000000007\n    n = len(nums)\n    ways = [0] * (n + 1)\n    ways[0] = 1\n    for i in range(1, n + 1):\n        hi = float('-inf')\n        lo = float('inf')\n        for j in range(i - 1, -1, -1):\n            hi = max(hi, nums[j])\n            lo = min(lo, nums[j])\n            if hi - lo > k:\n                break\n            ways[i] = (ways[i] + ways[j]) % mod\n    return ways[n]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Partition with a window of spread",
  templateName: "partition-spread-window",
  title: "Count Partitions With Max-Min Difference at Most K",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Partition", text: "The array is cut into groups." },
    { name: "Spread", text: "Each group's max minus min is at most k." },
    { name: "Count", text: "Count the valid partitions." },
  ],
  patterns: [
    { name: "Window extremes", text: "Track the min and max of the window." },
    { name: "Prefix counts", text: "Add the count of valid starts for each end." },
  ],
};
