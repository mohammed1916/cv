// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the suffix table with a jump window: a purchase covers a range of later items, so each item looks back a bounded window.

const SIMILAR = [
  { number: 746, title: 'Min Cost Climbing Stairs', relation: 'similar_to', pattern: 'best cost from the end, choosing among the next few steps' },
  { number: 2969, title: 'Minimum Number of Coins for Fruits II', relation: 'variation_of', pattern: 'same offer rule with a sliding window over the suffix table' },
];

const CODE = `def min_coins_for_fruits(prices):
    n = len(prices)
    dp = [0] * (n + 2)                       # dp[i] = fewest coins to finish from item i
    for i in range(n, 0, -1):
        best = min(dp[j] for j in range(i + 1, min(2 * i + 1, n + 1) + 1))
        dp[i] = prices[i - 1] + best         # buy item i now, then choose the next purchase
    return dp[1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Suffix table with a jump window',
  templateName: 'suffix-window-offers',
  title: 'Fewest coins to buy every fruit when offers cover later items',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Offer length', text: 'Change the upper bound of the window to match the offer length.' },
    { name: 'Forward pass', text: 'Build the table from the start instead when the state is the prefix.' },
    { name: 'Free items', text: 'Set the cost of a covered item to zero where the offer makes it free.' },
  ],
  patterns: [
    { name: 'Right to left', text: 'Each suffix only depends on later suffixes, so the table is filled backwards.' },
    { name: 'Window of choices', text: 'A purchase limits the next decisions to a window of later indices.' },
    { name: 'Sentinel at the end', text: 'Extra cells beyond the last item hold zero, so finishing costs nothing.' },
  ],
};
