// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template binary searches the sum value and counts subarrays whose sum is at most that value.

const SIMILAR = [
  { number: 668, title: 'Kth Smallest Number in Multiplication Table', relation: 'similar_to', pattern: 'binary search on the answer with a counting check' },
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'count values below a guess' },
];

const CODE = `def kth_smallest_subarray_sum(nums, k):
    def count_at_most(limit):
        # two pointers over positive numbers: count subarrays with sum <= limit
        total, left, window = 0, 0, 0
        for right, x in enumerate(nums):
            window += x
            while window > limit:
                window -= nums[left]
                left += 1
            total += right - left + 1
        return total
    lo, hi = min(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if count_at_most(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary search',
  pattern: 'Binary search on the answer',
  templateName: 'answer-search-two-pointer-count',
  title: 'Kth smallest subarray sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count rule', text: 'Change the counting check when the sums are not positive; the two-pointer count then needs a different method.' },
    { name: 'Target', text: 'Search for the k-th largest by flipping the comparison.' },
    { name: 'Range', text: 'Set the search range from the smallest and largest possible sums.' },
  ],
  patterns: [
    { name: 'Monotone predicate', text: 'The count of sums at most a guess only grows with the guess.' },
    { name: 'Two-pointer count', text: 'A sliding window counts all qualifying subarrays in one pass.' },
  ],
};
