// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a rotation check: a sorted array that is a rotation has at most one descent, and the shift is the distance to the start.

const SIMILAR = [
  { number: 153, title: 'Find Minimum in Rotated Sorted Array', relation: 'similar_to', pattern: 'find the single break in a rotated sorted array' },
  { number: 1752, title: 'Check if Array Is Sorted and Rotated', relation: 'variation_of', pattern: 'count descents and check the wrap-around' },
];

const CODE = `def minimumRightShifts(nums):
    n = len(nums)
    breaks = [i for i in range(n) if nums[i] > nums[(i + 1) % n]]
    if not breaks:
        return 0                         # already sorted
    if len(breaks) > 1:
        return -1
    start = (breaks[0] + 1) % n          # the smallest value starts the sorted run
    return (n - start) % n
`;

export const template = {
  category: 'Arrays',
  pattern: 'Single break in rotation',
  templateName: 'single-descent-rotation',
  title: 'Minimum right shifts to sort the array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Change to left shifts by flipping the final offset.' },
    { name: 'Duplicates', text: 'Allow equal neighbours when the array may repeat values.' },
  ],
  patterns: [
    { name: 'Count descents', text: 'A rotated sorted array has exactly one descent around the circle.' },
    { name: 'Offset from break', text: 'The shift is the distance from the break to the start.' },
  ],
};
