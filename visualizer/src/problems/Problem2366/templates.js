// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan from the right, and split each value into the fewest parts that keep its smallest part as large as allowed.

const SIMILAR = [
  { number: 2294, title: "Partition Array Such That Maximum Difference Is K", relation: "general_pattern", pattern: "greedy grouping on sorted values" },
  { number: 1754, title: "Largest Merge Of Two Strings", relation: "general_pattern", pattern: "greedy choice from both ends" },
  { number: 55, title: "Jump Game", relation: "general_pattern", pattern: "a greedy bound from the right" },
];

const CODE = `def min_replacements(nums):
    ops = 0
    prev = nums[-1]
    for x in reversed(nums[:-1]):
        if x > prev:
            parts = -(-x // prev)          # ceiling division
            ops += parts - 1
            prev = x // parts              # smallest part of the split
        else:
            prev = x
    return ops
`;

export const template = {
  category: "Greedy",
  pattern: "Split from the right into equal parts",
  templateName: "split-from-right-minimum",
  title: "Minimum replacements to sort the array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Order", text: "Scan from the left instead when the array must be non-increasing." },
    { name: "Strictness", text: "Change the test when equal values are allowed." },
    { name: "Target", text: "Replace the target value when the statement fixes a sorted order." },
  ],
  patterns: [
    { name: "Right to left", text: "Each value is compared with the value already fixed to its right." },
    { name: "Ceiling parts", text: "The fewest parts is a ceiling division." },
    { name: "Keep the largest small part", text: "Splitting evenly keeps the smallest piece as large as possible." },
  ],
};
