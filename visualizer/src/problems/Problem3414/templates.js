// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is weighted interval selection with a limit on the count of picks, sorted by end.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'variation_of', pattern: 'sort by end, then keep or skip each interval' },
  { number: 1235, title: 'Maximum Profit in Job Scheduling', relation: 'variation_of', pattern: 'weighted intervals, with the best total found by binary search on the previous compatible job' },
  { number: 1751, title: 'Maximum Number of Events That Can Be Attended II', relation: 'variation_of', pattern: 'weighted intervals with a cap on how many can be picked' },
];

const CODE = `def max_weight_with_limit(intervals, limit):
    # intervals: list of (start, end, weight); touching endpoints overlap
    items = sorted(intervals, key=lambda t: t[1])
    ends = [t[1] for t in items]
    dp = [[0] * (limit + 1) for _ in range(len(items) + 1)]
    for i, (s, e, w) in enumerate(items, 1):
        prev = bisect_left(ends, s)        # intervals ending strictly before s
        for k in range(1, limit + 1):
            take = w + dp[prev][k - 1]
            dp[i][k] = max(dp[i - 1][k], take)
    return dp[len(items)][limit]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Weighted intervals with a pick limit',
  templateName: 'weighted-interval-limit',
  title: 'Best weight from non-overlapping intervals with a pick cap',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pick limit', text: 'Change the limit value; the table gains one column per allowed pick.' },
    { name: 'Overlap rule', text: 'Use bisect_right instead of bisect_left when shared endpoints are allowed.' },
    { name: 'Tie break', text: 'When weights tie, compare the index lists in the required order before keeping a choice.' },
  ],
  patterns: [
    { name: 'Sort by end', text: 'Sorting by end lets the previous compatible interval be found with one binary search.' },
    { name: 'Take or skip', text: 'Each interval is either skipped or taken with the best compatible set before it.' },
  ],
};
