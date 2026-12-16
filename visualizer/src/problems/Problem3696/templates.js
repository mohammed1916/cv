// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template anchors two scans: one stays at the first word and one at the last, and the widest gap to a different word wins.

const SIMILAR = [
  { number: 1855, title: 'Maximum Distance Between a Pair of Values', relation: 'similar_to', pattern: 'widest index gap that meets a condition' },
  { number: 624, title: 'Maximum Distance in Arrays', relation: 'similar_to', pattern: 'widest gap using the ends of groups' },
];

const CODE = `def max_unequal_distance(words):
    n = len(words)
    best = 0
    first = words[0]
    for j in range(n - 1, 0, -1):        # anchor at the first word, scan from the end
        if words[j] != first:
            best = max(best, j)
            break
    last = words[-1]
    for i in range(n - 1):               # anchor at the last word, scan from the start
        if words[i] != last:
            best = max(best, n - 1 - i)
            break
    return best
`;

export const template = {
  category: 'Arrays',
  pattern: 'Two anchored scans',
  templateName: 'two-anchor-scan',
  title: 'Maximum distance between unequal words I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Condition', text: 'Change the test when the pair must satisfy a different relation.' },
    { name: 'Size', text: 'The same two scans work for larger lists with no change.' },
  ],
  patterns: [
    { name: 'Anchor at the ends', text: 'The widest pair always uses one of the two end positions.' },
    { name: 'Stop at first hit', text: 'Each scan stops at its first match, since it is the widest for that anchor.' },
  ],
};
