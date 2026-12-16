// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the binary search on the largest waiting time: test whether the signals can be scheduled under a limit.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the smallest feasible limit' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search with a greedy feasibility check' },
];

const CODE = `def smallest_largest_wait(green, feasible):
    low = max(green)
    high = sum(green)
    while low < high:
        mid = (low + high) // 2
        if feasible(mid, green):
            high = mid
        else:
            low = mid + 1
    return low
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Search on the answer',
  templateName: 'binary-search-wait',
  title: 'Smallest possible largest waiting time',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Feasibility', text: 'Change the greedy check for the rules of the task.' },
    { name: 'Bounds', text: 'Set the low bound to the largest single item and the high bound to the sum.' },
    { name: 'Minimise or maximise', text: 'Flip the search when the answer is a maximum.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'A larger limit makes the check easier.' },
    { name: 'Smallest feasible', text: 'Keep the least value that works.' },
    { name: 'Halving', text: 'Each test halves the candidate range.' },
  ],
};
