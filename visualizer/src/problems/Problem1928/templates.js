// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a DP over time: the cheapest cost to reach each city at each minute, within the time limit.

const SIMILAR = [
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'variation_of', pattern: 'layered shortest path with a limit on steps' },
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'shortest path relaxation' },
];

const CODE = `def min_cost_in_time(max_time, edges, passing_fees):
    n = len(passing_fees)
    INF = float("inf")
    # dp[t][v]: minimum fee to be at city v after exactly t minutes
    dp = [[INF] * n for _ in range(max_time + 1)]
    dp[0][0] = passing_fees[0]
    for t in range(1, max_time + 1):
        for u, v, w in edges:
            if w <= t:
                dp[t][v] = min(dp[t][v], dp[t - w][u] + passing_fees[v])
                dp[t][u] = min(dp[t][u], dp[t - w][v] + passing_fees[u])
    best = min(dp[t][n - 1] for t in range(max_time + 1))
    return -1 if best == INF else best
`;

export const template = {
  category: 'Dynamic programming',
  pattern: 'Time-layered shortest path',
  templateName: 'time-layered-path-dp',
  title: 'Minimum cost to reach the destination within a time limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Time budget', text: 'Change the layer count to match the time limit.' },
    { name: 'Costs', text: 'Add the node cost on entry, as this template does, or on exit.' },
    { name: 'Infeasible', text: 'Return -1 when no state reaches the destination in time.' },
  ],
  patterns: [
    { name: 'Layers by time', text: 'Each layer is one minute, so the time limit is part of the state.' },
    { name: 'Relax per edge', text: 'Each layer updates every edge whose duration fits.' },
  ],
};
