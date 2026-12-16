// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Take the largest value, add it, then increase it by one, repeated k times.

const SIMILAR = [
  { number: 1464, title: 'Maximum Product of Two Elements in an Array', relation: 'similar_to', pattern: 'use the two largest values' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'heap of the largest values' },
  { number: 2587, title: 'Rearrange Array to Maximize Prefix Score', relation: 'similar_to', pattern: 'greedy on a sorted list' },
];

const CODE = `best = max(nums)
total = 0
for _ in range(k):
    total += best
    best += 1
return total
`;

export const template = {
  category: 'Array',
  pattern: 'Add the largest value k times',
  templateName: 'greedy-max-plus-one',
  title: 'Maximum Sum With Exactly K Elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Values are small; the loop runs k times.' },
    { name: 'Repeat rule', text: 'Each pick increases the next pick by one.' },
    { name: 'Single element', text: 'A single element is repeated with increments.' },
  ],
  patterns: [
    { name: 'Greedy max', text: 'The largest current value is always the best pick.' },
    { name: 'Increment', text: 'Taking the largest adds one for the next round.' },
    { name: 'Closed form', text: 'An arithmetic sum can replace the loop.' },
  ],
};
