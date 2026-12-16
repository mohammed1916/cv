// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary search on the answer, with a greedy feasibility check that places the fewest new stations.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search the answer, then check feasibility greedily' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search the maximum, with a greedy count of pieces' },
];

const CODE = `def maximize_min_power(stations, r, k):
    n = len(stations)
    def feasible(target):
        added = [0] * (n + 1)      # difference array of placed stations
        used = 0
        power = 0
        for i in range(n):
            power += added[i]
            need = target - (stations[i] + power)
            if need > 0:
                if used + need > k:
                    return False
                used += need
                power += need
                end = min(n, i + 2 * r + 1)
                added[end] -= need   # the new stations stop helping after end
        return True
    lo, hi = min(stations), sum(stations) + k
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if feasible(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the answer',
  templateName: 'answer-bisect-greedy-check',
  title: 'Maximize the minimum powered city',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range of influence', text: 'Change the window width r; the greedy placement goes at the furthest useful position.' },
    { name: 'Budget', text: 'The number of new placements is capped by k, so the check fails as soon as the budget runs out.' },
  ],
  patterns: [
    { name: 'Monotone answer', text: 'If a minimum of target is reachable, every smaller target is reachable too, so bisect the answer.' },
    { name: 'Greedy feasibility', text: 'Place each missing unit as far right as it still helps, which uses the fewest placements.' },
  ],
};
