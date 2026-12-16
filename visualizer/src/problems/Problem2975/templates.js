// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pairwise difference set: every gap between two fence positions is a possible side length.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a set of seen values finds a matching pair' },
];

const CODE = `def max_square_area(m, n, hfences, vfences):
    MOD = 10**9 + 7
    def gaps(fences, end):
        points = [1] + sorted(fences) + [end]   # borders count as fences
        return {points[j] - points[i] for i in range(len(points)) for j in range(i + 1, len(points))}
    common = gaps(hfences, m) & gaps(vfences, n)
    if not common:
        return -1
    return max(common) ** 2 % MOD
`;

export const template = {
  category: 'Sets',
  pattern: 'Common differences from two sides',
  templateName: 'common-difference-set',
  title: 'Maximum square area by removing fences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shape', text: 'Use a different final measure when the shape is not a square.' },
    { name: 'Border', text: 'Change the border points when the field edges are not fences.' },
  ],
  patterns: [
    { name: 'Gap sets', text: 'Every achievable side is the difference between two positions on one axis.' },
    { name: 'Intersect', text: 'A square needs one side length that exists on both axes.' },
  ],
};
