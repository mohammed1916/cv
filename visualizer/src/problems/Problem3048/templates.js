// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Binary search the second and check with deadlines whether every decrement can happen before its index is marked.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the answer with a check' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on a speed with a feasibility test' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search on the answer' },
];

const CODE = `def feasible(t):
    # every index must be marked by time t, after enough decrements are done before it
    return check_deadlines(t)
lo, hi = 1, max_second
while lo < hi:
    mid = (lo + hi) // 2
    if feasible(mid): hi = mid
    else: lo = mid + 1
return lo if feasible(lo) else -1
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search the second with a deadline check',
  templateName: 'binary-search-deadline',
  title: 'Earliest Second to Mark Indices I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'The search range is the set of seconds.' },
    { name: 'Deadline check', text: 'The check counts decrements before each mark.' },
    { name: 'Impossible case', text: 'Return -1 when no second works.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'A later second is never worse.' },
    { name: 'Binary search', text: 'Halve the range using the check.' },
    { name: 'Greedy check', text: 'Use the earliest feasible operations first.' },
  ],
};
