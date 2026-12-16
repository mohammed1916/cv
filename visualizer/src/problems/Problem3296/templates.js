// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on time: test whether a given number of seconds is enough, then search for the smallest.

export const template = {
  category: 'Binary Search',
  pattern: 'Search on the answer',
  templateName: 'binary-search-time',
  title: 'Minimum number of seconds to make mountain height zero',
  similarProblems: [
    { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on the speed or time' },
    { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the capacity' },
  ],
  code: `def min_seconds(height, workers):
    def can_finish(t):
        # each worker with time w removes k levels where w * (1 + 2 + ... + k) <= t
        removed = 0
        for w in workers:
            k = 0
            while w * (k + 1) * (k + 2) // 2 <= t:
                k += 1
            removed += k
        return removed >= height

    lo, hi = 0, max(workers) * height * (height + 1) // 2
    while lo < hi:
        mid = (lo + hi) // 2
        if can_finish(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
  commonChanges: [
    { name: 'Cost', text: 'Change the per-worker cost formula; the search on time stays the same.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'If a time works, any larger time works, so binary search applies.' },
  ],
};
