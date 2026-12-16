// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 215, title: "Kth Largest Element in an Array", relation: "general_pattern", pattern: "a heap picks the extreme each time" },
  { number: 1046, title: "Last Stone Weight", relation: "general_pattern", pattern: "repeatedly take the two largest with a heap" },
];

const CODE = "def final_state(nums, k, multiplier):\n    heap = [(v, i) for i, v in enumerate(nums)]\n    heapify(heap)\n    for _ in range(k):\n        v, i = heappop(heap)\n        heappush(heap, (v * multiplier, i))\n    return [v for v, _ in sorted(heap, key=lambda x: x[1])]\n";

export const template = {
  category: "Heap",
  pattern: "Repeated multiply by the minimum",
  templateName: "heap-multiply-min",
  title: "Final Array State After K Multiplication Operations II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Smallest", text: "Each step multiplies the smallest value." },
    { name: "Ties", text: "Equal values use their index order." },
    { name: "Final", text: "The result keeps the original positions." },
  ],
  patterns: [
    { name: "Heap of extremes", text: "Pop the minimum, push the new value." },
    { name: "Index tiebreak", text: "Use the index to order ties." },
    { name: "Accelerate", text: "Large k needs a bulk method." },
  ],
};
