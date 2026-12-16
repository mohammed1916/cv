// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the unbounded subset-sum DP: track the fewest items needed for each total up to the target.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'fewest items to reach each total' },
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'subset sums with a table over totals' },
];

const CODE = `def min_operations(nums, target):
    INF = float("inf")
    best = [INF] * (target + 1)
    best[0] = 0
    for x in nums:
        for s in range(x, target + 1):
            best[s] = min(best[s], best[s - x] + 1)
    return best[target] if best[target] < INF else -1
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Fewest items per total',
  templateName: 'min-items-table',
  title: 'Minimum operations to form a subset sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Item rule', text: 'Change the value each operation contributes.' },
    { name: 'Reuse', text: 'Iterate forward for unlimited use or backward for one use per item.' },
    { name: 'Unreachable', text: 'Return the sentinel when the target cannot be formed.' },
  ],
  patterns: [
    { name: 'Table by total', text: 'Each total stores the fewest items that reach it.' },
    { name: 'Item order', text: 'Process each number and update every total it can reach.' },
    { name: 'Infinity', text: 'Unreached totals keep an infinite cost.' },
  ],
};
