// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a reverse union-find: add edges from the largest time down and count components at each level.

const SIMILAR = [
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'count components with union-find' },
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'edges sorted by weight decide when components merge' },
];

const CODE = `def min_time_for_k_components(n, edges, k):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    comps = n
    times = sorted({t for _, _, t in edges}, reverse=True)
    count_at = {}
    for t in times:                      # keep edges with time above t
        count_at[t] = comps
        for u, v, w in edges:
            if w == t:
                ru, rv = find(u), find(v)
                if ru != rv:
                    parent[ru] = rv
                    comps -= 1
    # pick the smallest time whose count of components is at most k
    return min((t for t in times if count_at[t] <= k), default=0)
`;

export const template = {
  category: 'Union Find',
  pattern: 'Add edges by weight, then count groups',
  templateName: 'reverse-threshold-union-find',
  title: 'Minimum time for K connected components',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target count', text: 'Change the comparison with k to match the number of groups required.' },
    { name: 'Direction', text: 'Add edges from the smallest weight up when the question asks about a maximum time.' },
  ],
  patterns: [
    { name: 'Threshold sweep', text: 'Each time step is a graph that only keeps edges above it, so the sweep answers every threshold.' },
    { name: 'Count on merge', text: 'Each successful union lowers the component count by one.' },
  ],
};
