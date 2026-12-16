// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries subsets of requests, from largest to smallest, and keeps one that leaves every building balanced.

const SIMILAR = [
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'enumerate every subset with bitmasks or recursion' },
  { number: 1655, title: 'Distribute Repeating Integers', relation: 'similar_to', pattern: 'check a subset against counts' },
];

const CODE = `def maximum_requests(n, requests):
    m = len(requests)
    best = 0
    for mask in range(1 << m):
        balance = [0] * n
        chosen = 0
        for i in range(m):
            if mask >> i & 1:
                src, dst = requests[i]
                balance[src] -= 1
                balance[dst] += 1
                chosen += 1
        if all(b == 0 for b in balance):
            best = max(best, chosen)
    return best
`;

export const template = {
  category: 'Bitmask',
  pattern: 'Enumerate subsets and check balance',
  templateName: 'subset-balance-check',
  title: 'Maximum number of achievable transfer requests',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of requests', text: 'Bitmask enumeration works up to about 20 items; switch to a search with pruning above that.' },
    { name: 'Constraint', text: 'Replace the balance check with another invariant, such as capacity per bin.' },
    { name: 'Objective', text: 'Maximise a weight sum instead of the count.' },
  ],
  patterns: [
    { name: 'Bit per item', text: 'Each bit says whether one request is taken.' },
    { name: 'Net flow zero', text: 'A chosen set is valid when every node has equal in and out moves.' },
    { name: 'Keep the best size', text: 'Track the largest valid subset seen.' },
  ],
};
