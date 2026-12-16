// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a search over the answer value: test each candidate target with a greedy spanning-tree check.

const SIMILAR = [
  { number: 1489, title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', relation: 'similar_to', pattern: 'Kruskal with edge groups by weight' },
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'spanning tree built by taking the cheapest safe edge' },
];

const CODE = `def max_stability(n, edges, k):
    candidates = sorted({s for _, _, s, _ in edges} | {2 * s for _, _, s, _ in edges})

    def feasible(target):
        parent = list(range(n))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        upgrades, joined = 0, 0
        for u, v, s, must in edges:
            if must and s < target:
                if 2 * s < target:
                    return False         # even an upgrade is too weak
                upgrades += 1            # the edge must be upgraded to count
        for u, v, s, must in sorted(edges, key=lambda e: -e[2]):
            ru, rv = find(u), find(v)
            if ru != rv:
                parent[ru] = rv
                joined += 1
        return joined == n - 1 and upgrades <= k

    best = -1
    for target in reversed(candidates):  # largest target first
        if feasible(target):
            best = target
            break
    return best
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Search over the answer with a spanning-tree check',
  templateName: 'answer-search-spanning-tree',
  title: 'Maximize spanning tree stability with upgrades',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Upgrade budget', text: 'Count each edge that needs an upgrade and compare with k, instead of a plain yes or no.' },
    { name: 'Search order', text: 'Use binary search over sorted candidates when the check is monotone.' },
  ],
  patterns: [
    { name: 'Test a target', text: 'Each candidate is a yes or no question, so the largest passing value is the answer.' },
    { name: 'Mandatory edges', text: 'Edges that must stay are checked first, because a weak one rules the target out.' },
  ],
};
