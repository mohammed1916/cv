// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds the answer greedily, keeping a choice only when the rest can still reach the target.

const SIMILAR = [
  { number: 46, title: 'Permutations', relation: 'variation_of', pattern: 'build a permutation position by position and try values in order' },
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'pick the smallest feasible value at each position' },
];

const CODE = `def smallest_negated_permutation(n, target):
    remaining = list(range(1, n + 1))
    signs = []
    for pos in range(n):
        for v in sorted(remaining):                 # try the smallest value first
            rest = [u for u in remaining if u != v]
            for s in (1, -1):                       # signed choice for this value
                if can_reach(rest, target - s * v):
                    signs.append(s * v)
                    remaining = rest
                    break
            else:
                continue
            break
    return signs

def can_reach(values, t):
    sums = {0}
    for v in values:
        sums = {x + y for x in sums for y in (v, -v)}
    return t in sums
`;

export const template = {
  category: 'Greedy Construction',
  pattern: 'Feasibility-checked greedy',
  templateName: 'greedy-with-feasibility',
  title: 'Lexicographically smallest signed permutation with a target sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign rule', text: 'If only positive or only negative signs are allowed, shrink the feasibility set to that sign.' },
    { name: 'Target range', text: 'Check the target against the allowed bounds before the greedy loop.' },
  ],
  patterns: [
    { name: 'Smallest first', text: 'Lexicographic order means each position takes the smallest value that still leaves a valid completion.' },
    { name: 'Feasibility test', text: 'A greedy step is kept only when a completion check succeeds.' },
  ],
};
