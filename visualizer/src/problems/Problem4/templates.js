// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary search for a partition: search the shorter array for a cut, which fixes the cut in the other array.

const SIMILAR = [
  { number: 153, title: 'Find Minimum in Rotated Sorted Array', relation: 'similar_to', pattern: 'binary search on a sorted structure, moving one bound to the cut that fails the test' },
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'sorted rows merge into one order, so count-based search narrows the answer' },
  { number: 719, title: 'Find K-th Smallest Pair Distance', relation: 'similar_to', pattern: 'binary search on the answer value, counting how many pairs fall at or below it' },
];

const CODE = `class Solution:
    def findMedianSortedArrays(self, nums1, nums2):
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1
        m, n = len(nums1), len(nums2)
        left = (m + n + 1) // 2
        low, high = 0, m
        while low <= high:
            cut1 = (low + high) // 2
            cut2 = left - cut1
            left1 = nums1[cut1 - 1] if cut1 > 0 else float('-inf')
            right1 = nums1[cut1] if cut1 < m else float('inf')
            left2 = nums2[cut2 - 1] if cut2 > 0 else float('-inf')
            right2 = nums2[cut2] if cut2 < n else float('inf')
            if left1 <= right2 and left2 <= right1:
                if (m + n) % 2 == 0:
                    return (max(left1, left2) + min(right1, right2)) / 2
                return max(left1, left2)
            if left1 > right2:
                high = cut1 - 1
            else:
                low = cut1 + 1
        raise ValueError("inputs must be sorted")
`;

export const template = {
  category: 'Binary search',
  pattern: 'Partition search on the shorter array',
  templateName: 'partition-binary-search',
  title: 'Median of two sorted arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target rank', text: 'The left side size is set from the total length; a k-th element search changes only this target.' },
    { name: 'Which side moves', text: 'A cut that puts a left value above the other side\'s right value means that cut is too far right; the opposite means too far left.' },
    { name: 'Empty sides', text: 'A cut at either end uses an infinite sentinel, so an empty side never needs a special branch.' },
  ],
  patterns: [
    { name: 'Search the shorter array', text: 'Binary search runs over the shorter array, so the search costs log of the smaller length.' },
    { name: 'One cut fixes the other', text: 'Choosing cut1 forces cut2 so both sides together hold the required count; only one search variable is needed.' },
    { name: 'Valid cut test', text: 'A cut is valid when each left value is at most the right value on the other side. The median then comes from the boundary values.' },
  ],
};
