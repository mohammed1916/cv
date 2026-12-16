// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix sum comparison: a level is good for Alice when its prefix beats the rest.

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'prefix sums compared with the remainder' },
];

const CODE = `def min_levels(points):
    n = len(points)
    total = sum(1 if p == 1 else -1 for p in points)   # one level gives +1 or -1
    prefix = 0
    for k in range(1, n):
        prefix += 1 if points[k - 1] == 1 else -1
        if prefix > total - prefix:                  # Alice ahead after k levels
            return k
    return -1
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix against the remainder',
  templateName: 'prefix-versus-rest',
  title: 'Minimum levels to gain more points',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value map', text: 'Change the per-level value when the points or the rule differ.' },
    { name: 'Compare rule', text: 'Change the comparison when the goal is a tie or a margin.' },
  ],
  patterns: [
    { name: 'Prefix and rest', text: 'Compare the prefix with the total minus the prefix.' },
    { name: 'First index', text: 'The first prefix that wins gives the minimum count.' },
  ],
};
