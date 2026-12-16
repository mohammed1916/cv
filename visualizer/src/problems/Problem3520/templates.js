// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on the threshold, where each guess counts pairs whose gap fits under it.

const SIMILAR = [
  { number: 719, title: 'Find K-th Smallest Pair Distance', relation: 'variation_of', pattern: 'binary search on a distance and count pairs under it' },
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'binary search on a value and count elements below it' },
];

const CODE = `def min_threshold(nums, need):
    def count_pairs(limit):
        total = 0
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                gap = abs(nums[i] - nums[j])
                if 0 < gap <= limit:
                    total += 1
        return total

    lo, hi = 0, max(nums) - min(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if count_pairs(mid) >= need:
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on a threshold with a count',
  templateName: 'threshold-count-search',
  title: 'Smallest threshold that reaches a pair count',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap rule', text: 'Change the gap test when the pair rule differs.' },
    { name: 'Counting', text: 'Count pairs with two pointers after sorting for a faster check.' },
    { name: 'Target', text: 'Change the required count to match the question.' },
  ],
  patterns: [
    { name: 'Monotone count', text: 'More threshold means more pairs, so the search is valid.' },
    { name: 'Count per guess', text: 'Each guess uses a counting pass to test the threshold.' },
  ],
};
