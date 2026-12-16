// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def sum_of_squares(nums):
    total = 0
    for left in range(len(nums)):
        seen = set()
        for right in range(left, len(nums)):
            seen.add(nums[right])
            total += len(seen) ** 2
    return total
`;

export const template = {
  category: "Sliding window",
  pattern: "Distinct count per right end",
  templateName: "distinct-count-windows",
  title: "Sum of squared distinct counts",
  similarProblems: [
    { number: 992, title: "Subarrays with K Different Integers", relation: "similar_to", pattern: "distinct values in subarrays" },
    { number: 828, title: "Count Unique Characters of All Substrings", relation: "similar_to", pattern: "contribution of each element to subarrays" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Large input", text: "Use a segment tree with lazy updates to maintain the sum of squared distinct counts, as in the II version." },
    { name: "Plain sum", text: "Add the distinct count itself, not its square, for the simpler version." },
  ],
  patterns: [
    { name: "Fix the start", text: "For each start, extend the end and keep a set; add the square of its size each time." },
    { name: "Whole run", text: "Every start and end pair is one subarray, so all are counted." },
  ],
};
