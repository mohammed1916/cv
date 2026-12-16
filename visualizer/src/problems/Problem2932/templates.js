// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def maximum_strong_pair_xor(nums):
    best = 0
    n = len(nums)
    for i in range(n):
        for j in range(n):                   # ordered pairs may reuse one value
            x, y = nums[i], nums[j]
            if abs(x - y) <= min(x, y):      # strong pair condition
                best = max(best, x ^ y)
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Pair check with a condition',
  templateName: 'pair-scan-xor',
  title: 'Maximum strong pair XOR',
  similarProblems: [
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "variation_of", pattern: "without the strong-pair limit" },
    { number: 2935, title: "Maximum Strong Pair XOR II", relation: "variation_of", pattern: "same rule with larger input" },
    { number: 1803, title: "Count Pairs With XOR in a Range", relation: "similar_to", pattern: "pair XOR with a range limit" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Pair rule", text: "Change the if-test to the new pair condition." },
    { name: "Distinct pairs", text: "Start the inner loop at i + 1 when a value cannot pair with itself." },
  ],
  patterns: [
    { name: "Brute check", text: "With small inputs, test every pair directly before optimising." },
    { name: "Best so far", text: "Keep the best value while scanning pairs." },
    { name: "Sorted window", text: "After sorting, strong partners of x are those within x of its value, so use a window." },
  ],
};
