// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def min_cost_walk(n, edges, queries):
    parent = list(range(n))
    mask = [(1 << 20) - 1] * n            # AND of all edge weights in a component

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v, w in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            mask[rv] &= mask[ru] & w
        else:
            mask[rv] &= w
    out = []
    for s, t in queries:
        if find(s) != find(t):
            out.append(-1)
        else:
            out.append(mask[find(s)])
    return out
`;

export const template = {
  category: 'Graphs',
  pattern: 'Union-find with a bitwise merge',
  templateName: 'union-find-bit-merge',
  title: 'Minimum cost walk in weighted graph',
  similarProblems: [
    { number: 2492, title: 'Minimum Score of a Path Between Two Cities', relation: 'similar_to', pattern: 'combine edge weights inside a connected component' },
    { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'union-find over edges' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Other operator', text: 'Replace the bitwise AND with min or max; the component logic stays.' },
    { name: 'Query cost', text: 'If queries are many, store one value per component root.' },
  ],
  patterns: [
    { name: 'Union the edges', text: 'Join the endpoints of every edge.' },
    { name: 'AND per component', text: 'The cost of a component is the AND of all its edge weights.' },
  ],
};
