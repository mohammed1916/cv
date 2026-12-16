// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template answers each query with union-find over edges sorted by length, using the query limit as a cut-off.

const SIMILAR = [
  { number: 1697, title: 'Checking Existence of Edge Length Limited Paths', relation: 'variation_of', pattern: 'union-find over edges below a limit' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'union-find for connectivity' },
];

const CODE = `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        self.parent[self.find(a)] = self.find(b)

def build_index(n, edges):
    # sort the edges by length, then record the first time each pair of nodes connects
    edges = sorted(edges, key=lambda e: e[2])
    dsu = DSU(n)
    return edges, dsu

def query(edges, dsu, p, q, limit):
    # use only edges shorter than the limit, ordered by length
    for u, v, w in edges:
        if w >= limit:
            break
        dsu.union(u, v)
    return dsu.find(p) == dsu.find(q)
`;

export const template = {
  category: 'Graphs',
  pattern: 'Union-find with a sorted edge sweep',
  templateName: 'dsu-sorted-edges-query',
  title: 'Check paths under an edge length limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Online queries', text: 'Sort the queries by limit and add edges as the limit grows, then answer each query in turn.' },
    { name: 'Comparison', text: 'Change the strict inequality when the statement uses less or equal.' },
    { name: 'Directed edges', text: 'Use one union per direction only when the statement allows one-way travel.' },
  ],
  patterns: [
    { name: 'Sort and sweep', text: 'Edges in increasing length make each prefix a valid graph for a limit.' },
    { name: 'Connectivity by union-find', text: 'Two nodes are connected exactly when their roots match.' },
    { name: 'Offline answers', text: 'A query only needs the edges shorter than its limit.' },
  ],
};
