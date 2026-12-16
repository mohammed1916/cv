// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bitmask DP over positions: choose the next index to take the lowest cost, tracking the used set.

const SIMILAR = [
  { number: 847, title: 'Shortest Path Visiting All Nodes', relation: 'similar_to', pattern: 'bitmask over visited items' },
];

const CODE = `def min_cost_permutation(score):
    n = len(score)
    INF = float("inf")
    dp = [INF] * (1 << n)           # dp[mask] = least cost to fill the positions in mask
    dp[0] = 0
    for mask in range(1 << n):
        if dp[mask] == INF:
            continue
        pos = bin(mask).count("1")  # next position to fill
        if pos == n:
            continue
        for i in range(n):
            if not mask & (1 << i):
                cost = abs(i - pos) + score[i]     # placement cost for item i at this position
                nxt = mask | (1 << i)
                dp[nxt] = min(dp[nxt], dp[mask] + cost)
    return dp[(1 << n) - 1]
`;

export const template = {
  category: 'Bitmask DP',
  pattern: 'Subset state over choices',
  templateName: 'bitmask-subset-dp',
  title: 'Find the minimum cost array permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost', text: 'Change the cost term added at each placement to the statement cost.' },
    { name: 'Size', text: 'Keep the state small; the mask size grows as two to the n.' },
  ],
  patterns: [
    { name: 'Mask as state', text: 'The set of used items is the state of the DP.' },
    { name: 'Place in order', text: 'Fill positions one at a time, so the count of set bits gives the position.' },
  ],
};
