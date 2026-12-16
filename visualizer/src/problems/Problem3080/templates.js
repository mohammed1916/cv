// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 215, title: "Kth Largest Element in an Array", relation: "general_pattern", pattern: "a heap keeps the best values in order" },
  { number: 362, title: "Design Hit Counter", relation: "general_pattern", pattern: "process events in time order" },
];

const CODE = "def unmarked_sum(nums, queries):\n    order = sorted(range(len(nums)), key=lambda i: (nums[i], i))\n    marked = [False] * len(nums)\n    total = sum(nums)\n    out = []\n    for index, k in queries:\n        if not marked[index]:\n            marked[index] = True\n            total -= nums[index]\n        for i in take_next_unmarked(order, marked, k):\n            total -= nums[i]\n            marked[i] = True\n        out.append(total)\n    return out\n";

export const template = {
  category: "Heap",
  pattern: "Process marks with a heap of unmarked values",
  templateName: "heap-mark-queries",
  title: "Mark Elements on Array by Performing Queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Mark", text: "Each query marks an element and the next smallest values." },
    { name: "Smallest", text: "Ties go to the smaller index." },
    { name: "Total", text: "The answer is the sum of unmarked values." },
  ],
  patterns: [
    { name: "Sorted order", text: "Sort once, then consume from the front." },
    { name: "Lazy pointer", text: "Skip marked items as they come." },
    { name: "Running total", text: "Subtract each newly marked value." },
  ],
};
