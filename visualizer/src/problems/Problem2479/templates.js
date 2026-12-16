// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the subtree sums plus a best XOR pair: compute each subtree total, then find two non-overlapping ones with the largest XOR.

const CODE = `def max_xor_disjoint(values, edges):
    n = len(values)
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    total = [0] * n
    tin, tout = [0] * n, [0] * n
    clock = [0]
    def dfs(u, parent):                 # subtree totals and entry/exit times
        tin[u] = clock[0]; clock[0] += 1
        total[u] = values[u]
        for w in adj[u]:
            if w != parent:
                dfs(w, u)
                total[u] += total[w]
        tout[u] = clock[0]
    dfs(0, -1)
    best = 0
    for a in range(n):                  # every pair that does not overlap
        for b in range(a + 1, n):
            disjoint = tout[a] <= tin[b] or tout[b] <= tin[a]
            if disjoint:
                best = max(best, total[a] ^ total[b])
    return best
`;

const SIMILAR = [
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'best XOR pair using a bit trie' },
  { number: 508, title: 'Most Frequent Subtree Sum', relation: 'similar_to', pattern: 'subtree totals computed in one post-order walk' },
];

export const template = {
  category: 'Trees',
  pattern: 'Subtree totals, then pair the best',
  templateName: 'subtree-totals-xor-pair',
  title: 'Largest XOR of two subtrees that do not overlap',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Swap XOR for a sum or product on the pair, and keep the subtree totals.' },
    { name: 'Scale', text: 'With large trees, replace the pair loop with a trie over the totals.' },
    { name: 'Overlap rule', text: 'Test nesting with entry and exit times instead of building sets.' },
  ],
  patterns: [
    { name: 'Totals before pairs', text: 'Every subtree total is computed once, then reused for each pair.' },
    { name: 'Entry and exit times', text: 'Two subtrees do not overlap exactly when one ends before the other starts.' },
    { name: 'Pair scan', text: 'Checking every pair is fine at small sizes; the trie is the large-size step.' },
  ],
};
