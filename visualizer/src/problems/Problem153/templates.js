// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the binary search that compares the middle value with the right end to choose a half.

const SIMILAR = [
  { number: 154, title: 'Find Minimum in Rotated Sorted Array II', relation: 'variation_of', pattern: 'the same probe, but duplicates can hide the drop, so the right end shrinks by one when the probe cannot decide' },
  { number: 33, title: 'Search in Rotated Sorted Array', relation: 'similar_to', pattern: 'first locate the drop, or decide which half is sorted, then search the target inside the right half' },
  { number: 81, title: 'Search in Rotated Sorted Array II', relation: 'similar_to', pattern: 'a rotated sorted array with duplicates, where the half-sorted test needs extra care' },
];

const CODE = `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Compare mid with the right end to pick a half',
  templateName: 'rotated-array-min-probe',
  title: 'Find minimum in rotated sorted array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Duplicates allowed', text: 'When mid and the right end are equal, the drop may be hidden on either side, so the right end moves in by one before the next probe.' },
    { name: 'Find a target instead', text: 'Keep the same half test, then check whether the target falls inside the sorted half before choosing where to search next.' },
    { name: 'Return the index', text: 'Return lo instead of nums[lo] when the position of the minimum is needed; the window logic does not change.' },
  ],
  patterns: [
    { name: 'Compare with the fixed end', text: 'Comparing mid with the right end, rather than the left, reveals which side holds the drop without needing the left boundary.' },
    { name: 'Keep the candidate', text: 'When mid may be the answer, hi moves to mid rather than mid minus one, so the candidate stays inside the window.' },
    { name: 'Shrink until one remains', text: 'The loop runs while lo is below hi, so it ends with one index left, and that index is the answer.' },
  ],
};
