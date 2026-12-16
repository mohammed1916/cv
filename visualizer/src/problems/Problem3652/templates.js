// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scores a base plan once, then tests each window by the change its rewrite causes.

const SIMILAR = [
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'variation_of', pattern: 'best single trade over prices' },
  { number: 122, title: 'Best Time to Buy and Sell Stock II', relation: 'similar_to', pattern: 'sum of daily gains' },
];

const CODE = `def best_window_rewrite(prices, strategy, k, window_delta):
    def score(plan):
        return sum(p * s for p, s in zip(prices, plan))

    base = score(strategy)
    best = base
    for start in range(len(prices) - k + 1):
        # how much the total changes if this window is rewritten
        delta = window_delta(prices, strategy, start, k)
        best = max(best, base + delta)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Base score, then window deltas',
  templateName: 'window-rewrite-delta',
  title: 'Best time to buy and sell stock using strategy',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window length', text: 'Change k and the rewrite rule when a window uses another pattern.' },
    { name: 'Score', text: 'Score each window by its change from the base, not by the full total.' },
  ],
  patterns: [
    { name: 'Base then delta', text: 'The base total is computed once, then each window only changes its own part.' },
    { name: 'Best window', text: 'The answer is the largest total over all windows.' },
  ],
};
