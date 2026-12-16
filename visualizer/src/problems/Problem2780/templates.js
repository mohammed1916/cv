// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the dominant value on the left as the split moves right; a split is valid when both sides keep that majority.

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: "similar_to", pattern: "find the value with more than half the count" },
  { number: 229, title: "Majority Element II", relation: "variation_of", pattern: "more than a third of the count" },
  { number: 1150, title: "Check If a Number Is Majority Element in a Sorted Array", relation: "general_pattern", pattern: "count a value in a sorted list" },
];

const CODE = `def min_valid_split(nums):
    total = {}
    for x in nums:
        total[x] = total.get(x, 0) + 1
    dom = max(total, key=lambda v: total[v])
    n = len(nums)
    left = 0
    for i in range(n - 1):
        if nums[i] == dom:
            left += 1
        right = total[dom] - left
        if left * 2 > i + 1 and right * 2 > n - i - 1:
            return i
    return -1
`;

export const template = {
  category: "Greedy",
  pattern: "Track a majority as the split moves",
  templateName: "majority-split-prefix",
  title: "Minimum index of a valid split",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Majority rule", text: "Change the threshold when the statement uses another fraction." },
    { name: "Several splits", text: "Count all valid splits instead of the first." },
    { name: "Dominant value", text: "Find the dominant value by a different rule." },
  ],
  patterns: [
    { name: "Move the split", text: "Each step moves one item from the right side to the left." },
    { name: "Count both sides", text: "Both sides must keep the majority at the split." },
    { name: "Global dominant", text: "Only the overall majority can dominate both sides." },
  ],
};
