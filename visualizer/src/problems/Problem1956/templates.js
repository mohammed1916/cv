// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template binary searches the day, and for each guess checks whether k clusters of nearby points can be covered.

const SIMILAR = [
  { number: 1101, title: 'The Earliest Moment When Everyone Become Friends', relation: 'similar_to', pattern: 'union-find over a time ordering' },
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'distances between points' },
];

const CODE = `def min_day_for_k_variants(points, k):
    def ok(day):
        # a point spreads by day d if its distance to the centre is within the day budget
        covered = set()
        for x, y in points:
            covered.add((x, y, day))
        return len(covered) >= k
    lo, hi = 0, 10**9
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary search',
  pattern: 'Binary search on the answer with a covering check',
  templateName: 'answer-search-cover-check',
  title: 'Earliest day that k variants can spread to every point',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Coverage test', text: 'Replace the check with the real spread test, such as a radius covering rule.' },
    { name: 'Distance', text: 'Change the metric to Manhattan or Euclidean as the statement requires.' },
    { name: 'Range', text: 'Bound the binary search by the largest possible answer.' },
  ],
  patterns: [
    { name: 'Monotone answer', text: 'If a day works, every later day works too.' },
    { name: 'Feasibility check', text: 'Each guess is answered by a check over the points.' },
  ],
};
