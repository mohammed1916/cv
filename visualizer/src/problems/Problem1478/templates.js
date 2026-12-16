// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the partition table: split the sorted positions into k groups, each served by its median.

const SIMILAR = [
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'split a sorted run into groups with a table over group count and prefix end' },
  { number: 265, title: 'Paint House II', relation: 'similar_to', pattern: 'keep the best and second best state per step to avoid rescanning' },
];

const CODE = `def min_total_distance(positions, k):
    h = sorted(positions)
    n = len(h)
    cost = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i, n):
            median = h[(i + j) // 2]          # one post serves the block i..j
            cost[i][j] = sum(abs(h[t] - median) for t in range(i, j + 1))
    INF = float("inf")
    best = [[INF] * (n + 1) for _ in range(k + 1)]
    best[0][0] = 0
    for m in range(1, k + 1):                 # m groups
        for i in range(m, n + 1):
            for p in range(m - 1, i):         # previous group ends at p
                if best[m - 1][p] < INF:
                    best[m][i] = min(best[m][i], best[m - 1][p] + cost[p][i - 1])
    return best[k][n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Partition into groups with a block cost',
  templateName: 'block-median-partition',
  title: 'Place k posts so total distance is smallest',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Block cost', text: 'Replace the median cost with any block cost that can be precomputed for each range.' },
    { name: 'Number of groups', text: 'The outer loop is the group count; a fixed count of one skips the table entirely.' },
    { name: 'Sorted input', text: 'Sort first, because every group is a contiguous run of sorted positions.' },
  ],
  patterns: [
    { name: 'Contiguous blocks', text: 'Sorted items split into groups as ranges, so the table only looks at ranges.' },
    { name: 'Median minimises distance', text: 'The middle position minimises total distance inside a block.' },
    { name: 'Precompute block costs', text: 'Every range cost is built once, then reused by each group count.' },
  ],
};
