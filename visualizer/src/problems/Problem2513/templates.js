// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template for the binary search on the answer.

const CODE = `def min_max(d1, d2, u1, u2):
    def ok(limit):
        free1 = limit - limit // d1
        free2 = limit - limit // d2
        free_both = limit - limit // (d1 * d2 // gcd(d1, d2))
        return free1 >= u1 and free2 >= u2 and free_both >= u1 + u2
    lo, hi = 1, 2 * (u1 + u2) + 10
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

const SIMILAR = [
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search the smallest feasible limit' },
  { number: 878, title: 'Nth Magical Number', relation: 'similar_to', pattern: 'inclusion-exclusion with lcm inside a binary search' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the answer with a feasibility check' },
];

export const template = {
  category: "Binary search",
  pattern: "Search the smallest limit that works",
  templateName: "search-answer-limit",
  title: "Smallest limit that satisfies counts",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
  {
    "name": "Constraint",
    "text": "Change the check inside ok() when the rule changes."
  },
  {
    "name": "Bounds",
    "text": "Set the search range from the input when a tighter bound is known."
  },
  {
    "name": "Count",
    "text": "Count with inclusion and exclusion for each condition."
  }
],
  patterns: [
    { name: 'Binary search the limit', text: 'Search for the smallest limit that passes the counting check.' },
    { name: 'Three counts', text: 'The limit must cover the first array, the second array, and both together.' },
  ],
};
