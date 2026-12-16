// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a monotonic stack: for each value, find how far it stays the maximum on each side.

const SIMILAR = [
  { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'previous and next greater values from a monotonic stack' },
  { number: 84, title: 'Largest Rectangle in Histogram', relation: 'similar_to', pattern: 'a monotonic stack gives each bar its span' },
];

const CODE = `def maximal_range(nums):
    n = len(nums)
    left = [0] * n
    right = [n - 1] * n
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            right[stack.pop()] = i - 1
        left[i] = stack[-1] + 1 if stack else 0
        stack.append(i)
    return [right[i] - left[i] + 1 for i in range(n)]
`;

export const template = {
  category: 'Stacks',
  pattern: 'Monotonic stack span',
  templateName: 'monotonic-stack-span',
  title: 'Maximal range that each element is maximum in it',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Max or min', text: 'Flip the comparison to find ranges where each value is the minimum.' },
    { name: 'Ties', text: 'Change the tie handling so equal values split the range differently.' },
  ],
  patterns: [
    { name: 'Span from the stack', text: 'The left and right limits come from the stack in one pass.' },
    { name: 'Pop when beaten', text: 'A value stops being the maximum when a larger one arrives.' },
  ],
};
