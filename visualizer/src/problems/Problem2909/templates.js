// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def minimum_sum(nums):
    n = len(nums)
    INF = float("inf")
    suffix_min = [INF] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix_min[i] = min(nums[i], suffix_min[i + 1])
    best = INF
    left_min = INF
    for j in range(n):
        if left_min < nums[j] and suffix_min[j + 1] < nums[j]:
            best = min(best, left_min + nums[j] + suffix_min[j + 1])
        left_min = min(left_min, nums[j])
    return -1 if best == INF else best
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix and suffix minimum',
  templateName: 'prefix-suffix-middle-check',
  title: 'Minimum sum of mountain triplets',
  similarProblems: [
    { number: 2908, title: "Minimum Sum of Mountain Triplets I", relation: "variation_of", pattern: "the smaller-input version" },
    { number: 2874, title: "Maximum Value of an Ordered Triplet II", relation: "similar_to", pattern: "prefix and suffix extremes around a middle" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Condition", text: "Change the comparison in the if-test to match the shape rule." },
    { name: "Objective", text: "Swap min for max when the best value is a maximum." },
  ],
  patterns: [
    { name: "Middle pivot", text: "Fix the middle index and combine the best value on each side." },
    { name: "Running best", text: "Keep the left side as a running value while scanning once." },
    { name: "Suffix minimum", text: "Precompute the minimum to the right so each peak checks in constant time." },
  ],
};
