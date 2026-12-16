// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree walk from the root that assigns each unit a reference amount, then answers ratio queries.

const SIMILAR = [
  { number: 1376, title: 'Time Needed to Inform All Employees', relation: 'similar_to', pattern: 'accumulate values down a tree from the root' },
  { number: 2368, title: 'Reachable Nodes With Restrictions', relation: 'similar_to', pattern: 'a tree walk that records values as it goes' },
];

const CODE = `from collections import deque

MOD = 10**9 + 7

def conversion_ratios(n, edges, queries):
    graph = {i: [] for i in range(n)}
    for u, v, f in edges:
        graph[u].append((v, f))
        graph[v].append((u, pow(f, MOD - 2, MOD)))
    amount = [0] * n
    amount[0] = 1
    queue = deque([0])
    seen = {0}
    while queue:
        u = queue.popleft()
        for v, f in graph[u]:
            if v not in seen:
                seen.add(v)
                amount[v] = amount[u] * f % MOD
                queue.append(v)
    return [amount[b] * pow(amount[a], MOD - 2, MOD) % MOD for a, b in queries]
`;

export const template = {
  category: 'Tree',
  pattern: 'Reference amounts and ratio queries',
  templateName: 'reference-ratio-walk',
  title: 'Ratios between units from one reference walk',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge direction', text: 'Add the reverse factor on each edge when conversions run both ways.' },
    { name: 'Modulus', text: 'Change the prime and its inverse when the modulus differs.' },
    { name: 'Query type', text: 'Return the raw amount instead of a ratio when the query asks for it.' },
  ],
  patterns: [
    { name: 'One reference walk', text: 'A single walk from the root gives each unit a reference value.' },
    { name: 'Ratios by division', text: 'A ratio of two units is their amounts divided, using a modular inverse.' },
  ],
};
