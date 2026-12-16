// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on the number of queries: test whether the first k queries can zero the array.

export const template = {
  category: 'Binary Search',
  pattern: 'Search on the number of operations',
  templateName: 'binary-search-queries',
  title: 'Zero array transformation II',
  similarProblems: [
    { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'a difference array checks range sums' },
    { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'apply range updates with a difference array' },
  ],
  code: `def min_queries(nums, queries):
    def can_zero(k):
        diff = [0] * (len(nums) + 1)
        # apply the first k range decrements with a difference array
        for l, r, v in queries[:k]:
            diff[l] += v
            diff[r + 1] -= v
        running = 0
        for i, x in enumerate(nums):
            running += diff[i]
            if x - running > 0:
                return False
        return True

    lo, hi = 0, len(queries)
    if not can_zero(hi):
        return -1
    while lo < hi:
        mid = (lo + hi) // 2
        if can_zero(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
  commonChanges: [
    { name: 'Operation', text: 'Change the update applied by each query; the search over the count stays.' },
  ],
  patterns: [
    { name: 'Monotone prefix', text: 'If k queries work, more queries also work, so binary search applies.' },
  ],
};
