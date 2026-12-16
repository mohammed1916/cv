// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 88, title: "Merge Sorted Array", relation: "general_pattern", pattern: "two lists are filled by comparing heads" },
  { number: 905, title: "Sort Array By Parity", relation: "general_pattern", pattern: "route each value into one of two groups" },
];

const CODE = "def distribute(nums):\n    a, b = [nums[0]], [nums[1]]\n    for x in nums[2:]:\n        if a[-1] > b[-1]:\n            a.append(x)\n        else:\n            b.append(x)\n    return a + b\n";

export const template = {
  category: "Simulation",
  pattern: "Two arrays by a comparison rule",
  templateName: "two-array-simulation",
  title: "Distribute Elements Into Two Arrays I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two lists", text: "Each value goes to one of two arrays." },
    { name: "Last value", text: "The choice compares the last item of each array." },
    { name: "Output", text: "The arrays are joined at the end." },
  ],
  patterns: [
    { name: "Simulate", text: "Follow the rule step by step." },
    { name: "Compare tails", text: "The last element decides the target." },
    { name: "Concatenate", text: "Join the lists at the end." },
  ],
};
