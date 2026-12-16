// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bottom-up tree sweep: settle children first, then pay the gap at each node.

const SIMILAR = [
  { number: 2322, title: 'Minimum Score After Removals on a Tree', relation: 'similar_to', pattern: 'root a tree, then combine values from child subtrees' },
  { number: 1376, title: 'Time Needed to Inform All Employees', relation: 'similar_to', pattern: 'process a rooted tree from the leaves upward' },
];

const CODE = `def min_increments(n, edges, cost):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    parent = [-1] * n
    order, seen = [0], [False] * n
    seen[0] = True
    for v in order:                       # BFS order: parents before children
        for w in adj[v]:
            if not seen[w]:
                seen[w] = True
                parent[w] = v
                order.append(w)
    total = [0] * n                       # cost of the heaviest path below each node
    extra = 0
    for v in reversed(order):             # children before parents
        kids = [total[c] for c in adj[v] if c != parent[v]]
        if kids:
            best = max(kids)
            extra += sum(best - t for t in kids)
            total[v] = best + cost[v]
        else:
            total[v] = cost[v]
    return extra
`;

export const template = {
  category: 'Trees',
  pattern: 'Bottom-up pass over a rooted tree',
  templateName: 'leaf-to-root-balance',
  title: 'Minimum increments to equalize leaf paths',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rooting', text: 'Choose the root first, then use parent links so each node sees only its children.' },
    { name: 'Balance rule', text: 'Change the gap formula when the cost of raising a branch differs from raising by one.' },
  ],
  patterns: [
    { name: 'Children first', text: 'A node can only be balanced once every child path length is known.' },
    { name: 'Max as target', text: 'The deepest child sets the target, and each shallower child pays the difference.' },
  ],
};
