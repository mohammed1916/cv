// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Split the array into pieces whose alternating-sign costs add up to the largest total, using a table of best splits by prefix.

const SIMILAR = [
  { number: 53, title: "Maximum Subarray", relation: "similar_to", pattern: "a running best over a sequence" },
  { number: 152, title: "Maximum Product Subarray", relation: "similar_to", pattern: "track best values as you go" },
  { number: 2, title: "Partition Array for Maximum Sum", relation: "general_pattern", pattern: "DP over prefix split points" },
];

const CODE = `def max_alternating_cost(nums):
    n = len(nums)
    best = [0] * (n + 1)
    best[0] = 0
    for end in range(1, n + 1):
        total = 0
        best_here = float("-inf")
        for start in range(end - 1, -1, -1):
            sign = 1 if (end - start) % 2 else -1
            total += sign * nums[start]
            best_here = max(best_here, best[start] + total)
        best[end] = best_here
    return best[n]
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Best split table over prefixes",
  templateName: "prefix-best-split-table",
  title: "Maximise total cost of alternating subarrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Sign pattern", text: "Change the sign rule when the alternation differs." },
    { name: "Piece limit", text: "Limit the piece length when pieces are capped." },
    { name: "Output", text: "Return the split points when asked." },
  ],
  patterns: [
    { name: "Prefix table", text: "Each end position stores its best total." },
    { name: "Signed running sum", text: "The cost of a piece is built from its end." },
    { name: "Best predecessor", text: "Each piece starts after the best earlier split." },
  ],
};
