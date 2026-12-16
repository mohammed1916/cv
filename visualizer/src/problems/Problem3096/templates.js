// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'prefix sum against the remainder' },
    { number: 2270, title: 'Number of Ways to Split Array', relation: 'similar_to', pattern: 'compare a prefix with the rest' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Both must play', text: 'Each player must play at least one level, so the split cannot be at an end.' },
    { name: 'Tied score', text: 'Require strictly more points, not equal points.' },
  ],
  patterns: [
    { name: 'Score each level', text: 'Plus one for a win and minus one for a loss.' },
    { name: 'First valid split', text: 'Find the first prefix whose total beats the rest.' },
  ],
};
