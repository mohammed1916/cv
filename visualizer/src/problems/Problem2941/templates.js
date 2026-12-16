// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `from math import gcd

def maximum_gcd_sum(nums, k):
    best = 0
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, v in enumerate(nums):
        prefix[i + 1] = prefix[i] + v
    for start in range(n):
        g = 0
        for end in range(start, n):
            g = gcd(g, nums[end])            # gcd of the subarray so far
            total = prefix[end + 1] - prefix[start]
            best = max(best, total * g)
    return best
`;

export const template = {
  category: 'Subarrays',
  pattern: 'Running gcd with subarray sums',
  templateName: 'running-gcd-subarray',
  title: 'Maximum GCD-sum of a subarray',
  similarProblems: [
    { number: 2447, title: "Number of Subarrays With GCD Equal to K", relation: "similar_to", pattern: "gcd of subarrays kept as groups" },
    { number: 1521, title: "Find a Value of a Mysterious Function Closest to Target", relation: "similar_to", pattern: "distinct running aggregates are few" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Combine rule", text: "Replace the product or gcd rule with the one the question asks for." },
    { name: "Length limit", text: "Skip ends that go past the allowed window length." },
  ],
  patterns: [
    { name: "Fold per start", text: "Extend each start one value at a time and update the running result." },
    { name: "Prefix sums", text: "Get any subarray sum in constant time from prefix sums." },
    { name: "Gcd groups", text: "Keep a list of (gcd, start) pairs ending at each index; there are only a few distinct gcds." },
  ],
};
