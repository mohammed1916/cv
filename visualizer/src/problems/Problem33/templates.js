// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the modified binary search: at each midpoint, find which half is still sorted, then decide which half can contain the target.

const SIMILAR = [
  { number: 81, title: 'Search in Rotated Sorted Array II', relation: 'variation_of', pattern: 'the same half-sorted test, but duplicate values can hide which half is sorted' },
  { number: 153, title: 'Find Minimum in Rotated Sorted Array', relation: 'similar_to', pattern: 'compare the middle value with an end value to decide which side holds the rotation point' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'a plain binary search over a sorted array that returns a position when the value is missing' },
];

const CODE = `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Find the sorted half, then test the target range',
  templateName: 'rotated-binary-search',
  title: 'Search in rotated sorted array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Duplicates', text: 'When values may repeat, the start, middle and end can be equal and hide the sorted half; the window must then shrink one step at each end.' },
    { name: 'Missing target', text: 'Return the position where the target would be inserted instead of -1 by returning lo when the loop ends.' },
    { name: 'Minimum instead of target', text: 'Keep the same halving, but move toward the side that is not sorted and stop when the window narrows to the rotation point.' },
  ],
  patterns: [
    { name: 'Sorted half first', text: 'Compare the start value with the middle value to learn which half is in order before using value ranges.' },
    { name: 'Range test on the sorted half', text: 'Only a sorted half has a clear value range, so the target is checked against that range to choose the side to keep.' },
    { name: 'Shrink by discarding a half', text: 'Each step removes the middle index and one half, so the window roughly halves and the loop runs in logarithmic steps.' },
  ],
};
