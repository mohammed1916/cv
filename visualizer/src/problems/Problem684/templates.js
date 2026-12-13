// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the disjoint-set (Union-Find) method: join endpoints with union by rank, and the first edge whose endpoints already share a root closes the cycle.

const SIMILAR = [
  { number: 685, title: 'Redundant Connection II', relation: 'variation_of', pattern: 'the graph is directed, so the same union-find check must also handle a node with two parents' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'union the endpoints of every edge, then count the distinct roots' },
  { number: 323, title: 'Number of Connected Components in an Undirected Graph', relation: 'similar_to', pattern: 'start with one set per node and subtract one for each successful union' },
];

const CODE = `def find_redundant_connection(edges):
    n = len(edges)
    parent = list(range(n + 1))
    rank = [1] * (n + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return [u, v]
        if rank[ru] < rank[rv]:
            parent[ru] = rv
        elif rank[ru] > rank[rv]:
            parent[rv] = ru
        else:
            parent[rv] = ru
            rank[ru] += 1
    return []
`;

export const template = {
  category: 'Graph',
  pattern: 'Union-Find cycle detection',
  templateName: 'union-find-cycle',
  title: 'Redundant connection',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Graph direction', text: 'For directed edges, a second check for a node with two parents is needed, because a plain union-find test cannot tell which edge to remove.' },
    { name: 'Return value', text: 'Return the redundant edge, the number of components, or a boolean for whether a cycle exists; the union and find steps stay the same.' },
    { name: 'Node labels', text: 'If labels are not 1 to n, map each label to an index first, or size the parent array from the largest label.' },
  ],
  patterns: [
    { name: 'Same root means cycle', text: 'Two endpoints with the same root are already connected, so the edge that joins them closes a cycle.' },
    { name: 'Union by rank with path halving', text: 'Attaching the shallower tree under the deeper one and shortening paths during find keeps each operation close to constant time.' },
    { name: 'Process in input order', text: 'The first edge that closes a cycle is the answer, because the edges before it form a forest.' },
  ],
};
