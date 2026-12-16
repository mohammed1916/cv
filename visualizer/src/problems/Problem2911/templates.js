// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Precompute the change cost of every substring as a semi-palindrome, then run a DP over the number of parts.

const SIMILAR = [
  { number: 1278, title: "Palindrome Partitioning III", relation: "variation_of", pattern: "partition a string and pay for changes" },
  { number: 132, title: "Palindrome Partitioning II", relation: "similar_to", pattern: "cut a string into palindromic pieces" },
  { number: 1043, title: "Partition Array for Maximum Sum", relation: "general_pattern", pattern: "DP over the number of parts" },
];

const CODE = `def min_changes(s, k):
    n = len(s)
    cost = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i, n):
            cost[i][j] = semi_cost(s[i:j + 1])
    INF = float("inf")
    dp = [[INF] * (n + 1) for _ in range(k + 1)]
    dp[0][0] = 0
    for parts in range(1, k + 1):
        for end in range(1, n + 1):
            for start in range(end):
                dp[parts][end] = min(dp[parts][end], dp[parts - 1][start] + cost[start][end - 1])
    return dp[k][n]
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Substring cost table then partition DP",
  templateName: "partition-dp-cost-table",
  title: "Minimum changes to make k semi-palindromes",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Part count", text: "Change k when the number of parts is fixed differently." },
    { name: "Cost rule", text: "Replace semi_cost when the piece rule changes." },
    { name: "Range", text: "Limit start positions when a piece has a maximum length." },
  ],
  patterns: [
    { name: "Cost first", text: "Every substring cost is computed once and reused." },
    { name: "Parts DP", text: "The table is indexed by parts used and end position." },
    { name: "Choose the last cut", text: "Each state picks where the last piece starts." },
  ],
};
