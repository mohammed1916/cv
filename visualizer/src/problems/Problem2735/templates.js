// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: cyclic shifts with running minimum. The code is the folder's own Python reference.

const SIMILAR = [
  // Only loose matches exist: both involve cyclic positions, but neither has the running-minimum step.
  { number: 189, title: "Rotate Array", relation: "similar_to", pattern: "cyclic shifts of an array by a chosen number of steps" },
  { number: 918, title: "Maximum Sum Circular Subarray", relation: "similar_to", pattern: "work with cyclic indexes using a wrap-around" },
];

const CODE = "def min_cost_collect(nums, x):\n    n = len(nums)\n    best = list(nums)\n    answer = sum(best)\n    for k in range(1, n):\n        for i in range(n):\n            best[i] = min(best[i], nums[(i - k) % n])\n        answer = min(answer, k * x + sum(best))\n    return answer\n";

export const template = {
  category: "Sliding Window",
  pattern: "Cyclic shifts with running minimum",
  templateName: "cyclic-shifts-minimum",
  title: "Collecting Chocolates",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Shift cost", text: "Each shift rotates types and costs x." },
    { name: "Minimum per type", text: "Track the best cost for each type across shifts." },
    { name: "Total", text: "The answer adds the shift costs to the minimum per type." },
  ],
  patterns: [
    { name: "Running minimum", text: "Update the minimum for each type after each shift." },
    { name: "Try every shift count", text: "Test all shift counts from 0 to n-1." },
  ],
};
