// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the binary search on the answer: find the smallest starting value that passes a feasibility check.

const SIMILAR = [
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on a feasible speed' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the smallest capacity that works' },
];

const CODE = `def least_initial_strength(strengths, can_defeat):
    low = 0
    high = sum(strengths)
    while low < high:
        mid = (low + high) // 2
        if can_defeat(mid, strengths):
            high = mid
        else:
            low = mid + 1
    return low
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Search on the answer',
  templateName: 'binary-search-answer',
  title: 'Least initial strength to defeat all monsters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Feasibility', text: 'Change the check that decides whether a value works.' },
    { name: 'Bounds', text: 'Set the low and high bounds from the input.' },
    { name: 'Direction', text: 'Flip the comparison when a larger value makes the check easier.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'Feasibility only goes one way as the value grows.' },
    { name: 'Smallest feasible', text: 'The loop keeps the smallest value that passes.' },
    { name: 'Halving', text: 'Each test halves the range of candidates.' },
  ],
};
