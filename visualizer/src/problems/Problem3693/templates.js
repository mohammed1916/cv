// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is shortest-path DP over steps: each jump of length d pays the step cost plus d squared.

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'DP over positions with a fixed set of jumps' },
  { number: 746, title: 'Min Cost Climbing Stairs', relation: 'similar_to', pattern: 'cheapest way to reach each position' },
];

const CODE = `def min_stair_cost(n, cost):
    INF = float("inf")
    best = [INF] * (n + 1)
    best[0] = 0
    for i in range(n):
        if best[i] == INF:
            continue
        for d in range(1, n - i + 1):    # every jump length from position i
            j = i + d
            best[j] = min(best[j], best[i] + cost[i] + d * d)
    return best[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Forward DP over jump lengths',
  templateName: 'forward-jump-dp',
  title: 'Climbing stairs II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Jump cost', text: 'Change the cost term when a jump is priced another way.' },
    { name: 'Jump set', text: 'Limit the jump lengths when only some are allowed.' },
  ],
  patterns: [
    { name: 'Forward relaxation', text: 'Each position pushes its best value to every position it can reach.' },
    { name: 'Unreached skip', text: 'Positions that are not reachable are skipped.' },
  ],
};
