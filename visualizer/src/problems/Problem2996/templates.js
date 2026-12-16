// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sum the longest prefix whose values rise by one each step, then find the smallest missing integer at or above that sum.

const SIMILAR = [
  { number: 41, title: "First Missing Positive", relation: "general_pattern", pattern: "the smallest value not present" },
  { number: 128, title: "Longest Consecutive Sequence", relation: "similar_to", pattern: "consecutive runs in a set" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a set of seen values" },
];

const CODE = `def missing_after_prefix(nums):
    total = nums[0]
    for i in range(1, len(nums)):
        if nums[i] != nums[i - 1] + 1:
            break
        total += nums[i]
    seen = set(nums)
    x = total
    while x in seen:
        x += 1
    return x
`;

export const template = {
  category: "Hash Table",
  pattern: "Longest run then smallest missing value",
  templateName: "run-then-smallest-missing",
  title: "Smallest missing integer after a sequential prefix sum",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Step rule", text: "Change the expected step when the run rises by another amount." },
    { name: "Start", text: "Begin from a different value when the prefix starts elsewhere." },
    { name: "Output", text: "Return the sum when the statement asks for it." },
  ],
  patterns: [
    { name: "Longest run first", text: "The run is read left to right until it breaks." },
    { name: "Set lookup", text: "A set makes the missing check quick." },
    { name: "Walk up", text: "Increase the candidate until it is absent." },
  ],
};
