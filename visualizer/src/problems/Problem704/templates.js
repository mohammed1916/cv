// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the halving-interval method: keep a window [left, right] and discard the half that cannot hold the target.

const SIMILAR = [
  { number: 35, title: 'Search Insert Position', relation: 'variation_of', pattern: 'the same sorted-array search, but the answer is the insertion point when the value is missing' },
  { number: 278, title: 'First Bad Version', relation: 'similar_to', pattern: 'a monotone yes/no predicate over indices, so each probe discards half the window' },
  { number: 33, title: 'Search in Rotated Sorted Array', relation: 'similar_to', pattern: 'after each midpoint check, decide which half is still sorted and can contain the target' },
];

const CODE = `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Halve a sorted interval',
  templateName: 'binary-search-interval',
  title: 'Binary search',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Return value', text: 'Return the insertion point, a boolean, or the first index satisfying a condition; the window update stays the same and only the returned bound changes.' },
    { name: 'Predicate instead of equality', text: 'Replace the comparison with a monotone test; when the test is true, keep the midpoint as a candidate and move right to search for an earlier one.' },
    { name: 'Rotated or duplicate values', text: 'Check which half is sorted before choosing a side, or shrink the window by one when duplicates make the direction ambiguous.' },
  ],
  patterns: [
    { name: 'Discard half each step', text: 'Each comparison removes every index on one side of mid, so the window size roughly halves on every iteration.' },
    { name: 'Closed interval bounds', text: 'Both left and right are inclusive, so the loop runs while left <= right and mid moves them past itself to guarantee progress.' },
    { name: 'Overflow-safe midpoint', text: 'Computing mid as left plus half the width avoids overflow in fixed-width integer languages.' },
  ],
};
