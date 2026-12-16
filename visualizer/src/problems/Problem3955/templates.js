// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-cost DP: track the number of strings and their cost as each position is added.

const SIMILAR = [
  { number: 1622, title: 'Fancy Sequence', relation: 'similar_to', pattern: 'track a running value per position' },
  { number: 926, title: 'Flip String to Monotone Increasing', relation: 'similar_to', pattern: 'cost per state while building a binary string' },
];

const CODE = `def valid_binary_strings(n, k, cost):
    # dp[c] = number of valid strings built so far with total cost c
    dp = [0] * (k + 1)
    dp[0] = 1
    for _ in range(n):
        nxt = [0] * (k + 1)
        for c in range(k + 1):
            for bit in (0, 1):
                nc = c + cost(bit)
                if nc <= k:
                    nxt[nc] += dp[c]
        dp = nxt
    return sum(dp)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count strings under a cost limit',
  templateName: 'cost-limit-count',
  title: 'Valid binary strings with cost limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost rule', text: 'Change the cost added by each character.' },
    { name: 'Validity', text: 'Add a state for the last character when adjacency matters.' },
    { name: 'Exact cost', text: 'Sum only the entry for the exact cost, not all entries up to the limit.' },
  ],
  patterns: [
    { name: 'Cost layers', text: 'Each position updates the count table indexed by total cost.' },
    { name: 'Cap', text: 'Drop any state whose cost passes the limit.' },
    { name: 'Two choices', text: 'Each position has two character choices.' },
  ],
};
