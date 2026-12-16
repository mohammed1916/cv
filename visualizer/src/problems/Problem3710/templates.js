// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template searches splits into two groups, scoring each split by its smallest pairwise distance inside a group.

const SIMILAR = [
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'Manhattan distance between points' },
  { number: 1131, title: 'Maximum of Absolute Value Expression', relation: 'similar_to', pattern: 'Manhattan distance and its sign variants' },
];

const CODE = `from itertools import combinations

def max_partition_factor(points):
    n = len(points)

    def dist(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    def smallest_inside(group):
        if len(group) < 2:
            return float("inf")          # no pair inside: no limit
        return min(dist(points[i], points[j]) for i, j in combinations(group, 2))

    best = 0
    for mask in range(1, (1 << n) - 1):  # each non-trivial two-group split
        a = [i for i in range(n) if mask >> i & 1]
        b = [i for i in range(n) if not mask >> i & 1]
        best = max(best, min(smallest_inside(a), smallest_inside(b)))
    return 0 if best == float("inf") else best
`;

export const template = {
  category: 'Geometry',
  pattern: 'Split into two groups, score by spread',
  templateName: 'two-group-min-distance',
  title: 'Maximum partition factor',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Change the distance function when the metric is Euclidean.' },
    { name: 'Group count', text: 'Change the split loop when the points go into more groups.' },
  ],
  patterns: [
    { name: 'Score each split', text: 'Each split is scored by its weakest pair, and the best split wins.' },
    { name: 'Single point groups', text: 'A group with one point has no pair, so it puts no limit on the score.' },
  ],
};
