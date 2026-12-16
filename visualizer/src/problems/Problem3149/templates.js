// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 943, title: "Find the Shortest Superstring", relation: "similar_to", pattern: "bitmask over used items plus the last item chosen" },
  { number: 1879, title: "Minimum XOR Sum of Two Arrays", relation: "similar_to", pattern: "assignment cost with a used-set mask" },
  { number: 847, title: "Shortest Path Visiting All Nodes", relation: "similar_to", pattern: "state is a visited set plus the current node" },
];

const CODE = `def min_cost_permutation(nums):
    n = len(nums)
    INF = float("inf")
    dp = [[INF] * n for _ in range(1 << n)]   # dp[mask][last] = least cost so far
    dp[1][0] = 0                              # the order starts at index 0
    for mask in range(1 << n):
        for last in range(n):
            if dp[mask][last] == INF:
                continue
            for nxt in range(n):
                if mask >> nxt & 1:
                    continue
                cost = dp[mask][last] + abs(last - nums[nxt])
                bit = mask | (1 << nxt)
                dp[bit][nxt] = min(dp[bit][nxt], cost)
    full = (1 << n) - 1
    return min(dp[full][last] + abs(last - nums[0]) for last in range(n))
`;

export const template = {
  category: 'Bitmask DP',
  pattern: 'Subset state over choices',
  templateName: 'bitmask-subset-dp',
  title: 'Find the minimum cost array permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Closed loop", text: "The last pick pays one more cost back to the first element, which is why position 0 is fixed first." },
    { name: "Smallest order", text: "To return the lexicographically smallest best order, rebuild the path from the table by trying the smallest next index first." },
    { name: "Different pair cost", text: "Change the term added for each step to the statement formula; the mask and last index stay the same." },
  ],
  patterns: [
    { name: "Mask and last item", text: "State is the set of used indices and the last index placed, so a step cost can depend on both." },
    { name: "Fixed start", text: "A cycle can start anywhere, so fixing index 0 first removes repeated rotations." },
    { name: "Close the cycle", text: "After the full mask is reached, add the cost from the last index back to the start." },
  ],
};
