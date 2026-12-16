// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Grow the OR from each start index until it reaches k, and keep the shortest such subarray.

const SIMILAR = [
  { number: 2411, title: 'Smallest Subarrays With Maximum Bitwise OR', relation: 'similar_to', pattern: 'OR over ranges changes only a few times' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'shortest window meeting a threshold' },
  { number: 1521, title: 'Find a Value of a Mysterious Function Closest to Target', relation: 'similar_to', pattern: 'range AND queries' },
];

const CODE = `best = inf
for start in range(len(nums)):
    value = 0
    for end in range(start, len(nums)):
        value |= nums[end]
        if value >= k:
            best = min(best, end - start + 1)
            break
return -1 if best == inf else best
`;

export const template = {
  category: 'Array',
  pattern: 'Grow the OR from each start',
  templateName: 'or-grow-from-start',
  title: 'Shortest Subarray With OR at Least K I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change k to change the target value of the OR.' },
    { name: 'Single element', text: 'One element can already reach the threshold.' },
    { name: 'No window', text: 'Return -1 when no subarray reaches k.' },
  ],
  patterns: [
    { name: 'OR only grows', text: 'Adding elements never clears bits.' },
    { name: 'Early stop', text: 'Once the OR reaches k, longer windows from this start are worse.' },
    { name: 'Shortest wins', text: 'Keep the smallest window over all starts.' },
  ],
};
