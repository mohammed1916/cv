// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the binary search on the answer: the median of the distinct counts is found with a window count check.

const SIMILAR = [
  { number: 995, title: 'Minimum Number of K Consecutive Bit Flips', relation: 'similar_to', pattern: 'binary search with a window feasibility check' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rank', text: 'Change the target rank when the statement asks for another percentile.' },
    { name: 'Count function', text: 'Replace at_most with the counter the question defines.' },
  ],
  patterns: [
    { name: 'Monotone count', text: 'at_most(k) grows with k, so binary search on k works.' },
    { name: 'Window counting', text: 'A sliding window counts the subarrays for each k.' },
  ],
};
