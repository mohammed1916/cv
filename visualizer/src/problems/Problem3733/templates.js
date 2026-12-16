// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template binary searches on the total time, testing whether a given time is enough for all deliveries.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the answer with a greedy check' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on a rate, with a feasibility check' },
];

const CODE = `def min_time_for_deliveries(trips, need):
    # trips[i]: how many deliveries worker i can make per unit of time
    def enough(t):
        return sum(t // rate for rate in trips) >= need

    lo, hi = 0, max(trips) * need
    while lo < hi:
        mid = (lo + hi) // 2
        if enough(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the time answer',
  templateName: 'time-answer-search',
  title: 'Minimum time to complete all deliveries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Capacity', text: 'Change the per-time count when a worker has a different rate or limit.' },
    { name: 'Bounds', text: 'Set the upper bound from the slowest possible schedule.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'A longer time never completes less work, so the test is monotone.' },
    { name: 'Smallest passing time', text: 'The first time that passes is the answer, found by halving.' },
  ],
};
