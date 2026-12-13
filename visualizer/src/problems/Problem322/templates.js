// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bottom-up table method: each subtotal is built from smaller subtotals that are already final.

const SIMILAR = [
  { number: 518, title: 'Coin Change II', relation: 'variation_of', pattern: 'same coin table, but count the combinations instead of minimizing the count' },
  { number: 377, title: 'Combination Sum IV', relation: 'similar_to', pattern: 'build a table over totals, where each total is filled from smaller totals' },
  { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'minimum count of parts that sum to a target, with parts taken from a fixed set' },
];

const CODE = `def coin_change(coins, amount):
    INF = float('inf')
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Bottom-up minimum over a table of subtotals',
  templateName: 'unbounded-min-table',
  title: 'Coin change',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Objective', text: 'Replace min with max, or with a sum for counting; the table order and transition stay the same.' },
    { name: 'Coin limits', text: 'If each coin may be used only once, iterate the amounts in reverse for each coin so a coin is not reused.' },
    { name: 'Unreachable value', text: 'Pick the sentinel to match the answer: infinity for minimum, zero for counting, and map it to -1 only when reporting the result.' },
  ],
  patterns: [
    { name: 'Build from smaller totals', text: 'Each entry depends only on entries with smaller totals, so filling the table in increasing order makes every value final when it is read.' },
    { name: 'Try each choice once per total', text: 'For every total, each available coin is tried as the last piece, and the best result over those choices is kept.' },
    { name: 'Sentinel for unreachable', text: 'A value that stays at the sentinel marks a total that no combination reaches, which the final check turns into the required failure answer.' },
  ],
};
