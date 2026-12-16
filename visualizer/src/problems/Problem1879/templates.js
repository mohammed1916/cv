// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Bitmask assignment.

const SIMILAR = [
  { number: 526, title: "Beautiful Arrangement", relation: 'similar_to', pattern: "assignment with a used mask" },
  { number: 1947, title: "Maximum Compatibility Score Sum", relation: 'similar_to', pattern: "pair assignment with bitmask DP" },
];

const CODE = `def minimum_xor_sum(nums1, nums2):
    n = len(nums1)
    INF = float('inf')
    dp = [INF] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        i = bin(mask).count('1')
        if i >= n:
            continue
        for j in range(n):
            if not mask >> j & 1:
                nxt = mask | 1 << j
                dp[nxt] = min(dp[nxt], dp[mask] + (nums1[i] ^ nums2[j]))
    return dp[-1]
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Bitmask assignment",
  templateName: 'problem1879-main',
  title: "Minimum XOR Sum of Two Arrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cost", text: "Use another pair cost." },
    { name: "Objective", text: "Maximize instead." },
  ],
  patterns: [
    { name: "Mask of used", text: "Bit per position." },
    { name: "Fill in order", text: "Position i is the popcount of the mask." },
  ],
};
