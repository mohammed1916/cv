// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the increases needed when moving from one array to the target, using differences.

const SIMILAR = [
  { number: 1526, title: 'Minimum Number of Increments on Subarrays to Form a Target Array', relation: 'similar_to', pattern: 'sum the positive differences between neighbours' },
  { number: 1558, title: 'Minimum Numbers of Function Calls to Make Target Array', relation: 'similar_to', pattern: 'count the operations needed to reach a target array' },
];

const CODE = `def min_operations_to_target(target):
    ops = target[0]
    for i in range(1, len(target)):
        ops += max(0, target[i] - target[i - 1])
    return ops
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sum of positive differences',
  templateName: 'positive-difference-sum',
  title: 'Minimum operations to reach target array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'If an operation can also decrease, count the negative differences as well.' },
    { name: 'Start', text: 'Start from the array the statement gives instead of zeros.' },
  ],
  patterns: [
    { name: 'Rise counts', text: 'Each rise between neighbours needs its own operation.' },
    { name: 'Linear pass', text: 'One pass over adjacent pairs is enough.' },
  ],
};
