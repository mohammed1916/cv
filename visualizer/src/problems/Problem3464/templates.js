// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on the answer, with a greedy check that tests whether k points fit.

const SIMILAR = [
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search the answer and test feasibility greedily' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search the capacity and check with a greedy pass' },
];

const CODE = `def max_min_distance(points, k, feasible):
    # feasible(points, k, d) is True when k points can all be at least d apart
    lo, hi = 0, max_pair_distance(points)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if feasible(points, k, mid):
            lo = mid
        else:
            hi = mid - 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the answer',
  templateName: 'binary-search-answer',
  title: 'Largest minimum distance with a feasibility test',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Flip the search when the answer must be a minimum rather than a maximum.' },
    { name: 'Feasibility', text: 'Change the greedy check to match the rule for placing items.' },
    { name: 'Candidates', text: 'Search only over the pair distances when the answer must be one of them.' },
  ],
  patterns: [
    { name: 'Monotone answer', text: 'If a distance works, every smaller distance also works.' },
    { name: 'Greedy check', text: 'Placing each point as early as possible tests feasibility in one pass.' },
  ],
};
