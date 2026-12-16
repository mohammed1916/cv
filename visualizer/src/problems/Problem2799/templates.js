// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the window count: for each start, extend until the window holds every distinct value of the array.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window with a count of distinct values' },
  { number: 992, title: 'Subarrays with K Different Integers', relation: 'similar_to', pattern: 'count subarrays by the number of distinct values in the window' },
];

const CODE = `def count_complete_subarrays(nums):
    target = len(set(nums))              # distinct values in the whole array
    count = 0
    for start in range(len(nums)):
        seen = set()
        for end in range(start, len(nums)):
            seen.add(nums[end])
            if len(seen) == target:       # every value is present in this subarray
                count += 1
    return count
`;

export const template = {
  category: 'Arrays',
  pattern: 'Count subarrays with full distinct set',
  templateName: 'distinct-window-count',
  title: 'Subarrays that contain every distinct value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Faster version', text: 'Use a sliding window with a counter per value for longer arrays.' },
    { name: 'Different target', text: 'Compare with another count if the window must hold a fixed number of values.' },
    { name: 'Counting rule', text: 'Count the windows that start at the first valid position, if the answer is the minimum.' },
  ],
  patterns: [
    { name: 'Target from the whole', text: 'The distinct count of the full array is the goal each window is measured against.' },
    { name: 'Extend and count', text: 'Once a window is complete, every longer one that starts there is also complete.' },
    { name: 'Set for distinct values', text: 'A set tracks the distinct values as the window grows.' },
  ],
};
