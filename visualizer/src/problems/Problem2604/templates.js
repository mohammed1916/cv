// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on the total time, with a feasibility check for each hen.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search the time, then check each worker greedily' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search a rate against a per-pile time cost' },
];

const CODE = `def minTimeToEatAll(hens, grains):
    grains = sorted(grains)
    def feasible(t):
        g = 0                            # next grain index to eat
        for h in sorted(hens, reverse=True):
            # the hen eats as many grains as the time allows, growing its pace each step
            eaten = 0
            budget = t
            step = h
            while g < len(grains) and eaten + 1 <= budget:
                budget -= step
                if budget < 0:
                    break
                g += 1
                eaten += 1
                step += 1
        return g == len(grains)
    lo, hi = 0, sum(grains) * max(hens) + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on time',
  templateName: 'time-bisect-greedy-check',
  title: 'Minimum time to eat all grains',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pace rule', text: 'Change how a hen speeds up, which changes the greedy feasibility check.' },
    { name: 'Upper bound', text: 'Set the search range from the largest possible total time.' },
  ],
  patterns: [
    { name: 'Monotone time', text: 'If a time is enough, any larger time is enough, so bisect it.' },
    { name: 'Greedy assignment', text: 'Let the strongest worker take the work it can finish within the time.' },
  ],
};
