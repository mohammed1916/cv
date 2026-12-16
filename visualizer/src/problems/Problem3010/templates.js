// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each subarray costs its first value, so the first element is fixed and the two smallest later values are the best starts.

const SIMILAR = [
  { number: 561, title: "Array Partition", relation: "similar_to", pattern: "sort and pair the smallest values" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "find a pair by value" },
  { number: 2, title: "Add Two Numbers", relation: "general_pattern", pattern: "a fixed rule per step" },
];

const CODE = `def min_cost_three(nums):
    rest = sorted(nums[1:])
    return nums[0] + rest[0] + rest[1]
`;

export const template = {
  category: "Greedy",
  pattern: "Fix the first value and pick the two smallest later",
  templateName: "smallest-two-after-first",
  title: "Divide an array into subarrays with minimum cost",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Piece count", text: "Change the number of starts when the array is split into more pieces." },
    { name: "Cost rule", text: "Use the largest value when the cost rule is reversed." },
    { name: "Output", text: "Return the split points when asked." },
  ],
  patterns: [
    { name: "Fixed first", text: "The first value always starts a subarray." },
    { name: "Two smallest", text: "The two smallest later values are the cheapest extra starts." },
    { name: "Sort the rest", text: "Sorting finds those two in one step." },
  ],
};
