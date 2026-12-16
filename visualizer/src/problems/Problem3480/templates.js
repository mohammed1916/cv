// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sweep over the right end that keeps the latest left limit per pair, then counts good subarrays.

const SIMILAR = [
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'count subarrays by their left and right ends' },
  { number: 2302, title: 'Count Subarrays With Score Less Than K', relation: 'similar_to', pattern: 'sweep the right end and count valid starts' },
];

const CODE = `def max_subarrays_without_one_pair(n, pairs):
    best = 0
    for drop in range(len(pairs)):
        active = [p for i, p in enumerate(pairs) if i != drop]
        # bad[r] is the largest left end that makes a subarray ending at r contain a pair
        bad = [0] * (n + 1)
        for a, b in active:
            lo, hi = min(a, b), max(a, b)
            bad[hi] = max(bad[hi], lo)
        total = 0
        left_limit = 0
        for r in range(1, n + 1):
            left_limit = max(left_limit, bad[r])
            total += r - left_limit
        best = max(best, total)
    return best
`;

export const template = {
  category: 'Prefix Sum',
  pattern: 'Latest bad left per right end',
  templateName: 'latest-bad-left',
  title: 'Count valid subarrays after dropping one pair',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Dropped item', text: 'Change how many pairs may be dropped; the loop grows with the count.' },
    { name: 'Bad rule', text: 'Change the bad-left formula when a pair rule differs.' },
    { name: 'Counting', text: 'Each right end adds the number of valid left ends.' },
  ],
  patterns: [
    { name: 'Latest constraint', text: 'The most recent bad left limits every later subarray.' },
    { name: 'Enumerate the drop', text: 'Each candidate removal is tested once, which is simple to follow.' },
  ],
};
