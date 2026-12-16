// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template maps each value to its square-free part, then walks from the root keeping counts of those parts.

const SIMILAR = [
  { number: 437, title: 'Path Sum III', relation: 'similar_to', pattern: 'walk from the root keeping counts of values on the path' },
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'tree walk with a parent relation' },
];

const CODE = `from collections import defaultdict

def square_free_part(x):
    d = 2
    while d * d <= x:
        while x % (d * d) == 0:          # remove square factors
            x //= d * d
        d += 1
    return x

def sum_square_ancestors(parent, value):
    # parent[v] is the parent of node v, or -1 for the root
    children = defaultdict(list)
    for v, p in enumerate(parent):
        if p != -1:
            children[p].append(v)
    total = 0
    seen = defaultdict(int)              # counts of square-free parts on the path
    def walk(v):
        nonlocal total
        part = square_free_part(value[v])
        total += seen[part]               # ancestors with the same part multiply to a square
        seen[part] += 1
        for c in children[v]:
            walk(c)
        seen[part] -= 1
    roots = [v for v, p in enumerate(parent) if p == -1]
    for r in roots:
        walk(r)
    return total
`;

export const template = {
  category: 'Trees',
  pattern: 'Tree walk with square-free counts',
  templateName: 'tree-square-free-count',
  title: 'Sum of perfect square ancestors',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change the pair test when the product must be a different kind of number.' },
    { name: 'Walk', text: 'Use an explicit stack for deep trees instead of recursion.' },
  ],
  patterns: [
    { name: 'Square-free key', text: 'Two values multiply to a square exactly when their square-free parts match.' },
    { name: 'Counts on the path', text: 'The walk keeps counts of the parts above the node and undoes them on return.' },
  ],
};
