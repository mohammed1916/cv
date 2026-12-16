// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def median_uniqueness(nums):
    n = len(nums)
    total = n * (n + 1) // 2
    target = (total + 1) // 2            # position of the median in the sorted list of counts

    def at_most(k):
        # number of subarrays with at most k distinct values
        count = {}
        left = 0
        res = 0
        for right, v in enumerate(nums):
            count[v] = count.get(v, 0) + 1
            while len(count) > k:
                count[nums[left]] -= 1
                if count[nums[left]] == 0:
                    del count[nums[left]]
                left += 1
            res += right - left + 1
        return res

    lo, hi = 1, len(set(nums))
    while lo < hi:
        mid = (lo + hi) // 2
        if at_most(mid) >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Search the answer with a window count',
  templateName: 'search-answer-window-count',
  title: 'Find the median of the uniqueness array',
  similarProblems: [
    { number: 992, title: 'Subarrays with K Different Integers', relation: 'similar_to', pattern: 'count subarrays with at most k distinct values' },
    { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'at-most counting with a sliding window' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Another statistic', text: 'Replace median by another rank and the same count works.' },
    { name: 'Window count', text: 'The count of subarrays with at most m distinct comes from a two-pointer pass.' },
  ],
  patterns: [
    { name: 'Binary search the answer', text: 'Search the number of distinct values.' },
    { name: 'Count at most', text: 'Count subarrays with at most that many distinct values, then compare to the middle rank.' },
  ],
};
