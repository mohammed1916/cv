// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bitmask DP: each value covers a set of targets, and the DP keeps the cheapest cover.

const SIMILAR = [
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'bitmask over which items are used' },
  { number: 1723, title: 'Find Minimum Time to Finish All Jobs', relation: 'similar_to', pattern: 'bitmask DP over assigned items' },
];

const CODE = `from math import lcm

def min_increments(nums, targets):
    full = (1 << len(targets)) - 1
    INF = float("inf")
    dp = [INF] * (full + 1)
    dp[0] = 0
    for x in nums:
        nxt = dp[:]
        for mask in range(full + 1):
            if dp[mask] == INF:
                continue
            for j in range(len(targets)):
                if mask >> j & 1:
                    continue
                m = lcm(targets[j], 1)
                new_x = ((x + m - 1) // m) * m   # cost to reach a multiple of the target
                cost = dp[mask] + (new_x - x)
                new_mask = mask | (1 << j)
                nxt[new_mask] = min(nxt[new_mask], cost)
        dp = nxt
    return dp[full]
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Bitmask over covered targets',
  templateName: 'bitmask-cover-dp',
  title: 'Cheapest cover of targets by bitmask',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target set', text: 'Change the targets list; the mask size grows with the number of targets.' },
    { name: 'Cost', text: 'Change the cost term when raising a value has a different price.' },
    { name: 'Lcm grouping', text: 'Group targets by their lcm when several targets share one multiple.' },
  ],
  patterns: [
    { name: 'Subset state', text: 'A bitmask records which targets are already covered.' },
    { name: 'Try each value', text: 'Each value chooses one new target to cover, then the state is updated.' },
  ],
};
