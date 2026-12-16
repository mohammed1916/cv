// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each candidate k in a fixed order, and a candidate is valid when the swap rule can sort the permutation.

const SIMILAR = [
  { number: 1829, title: 'Maximum XOR for Each Query', relation: 'similar_to', pattern: 'bitwise value chosen from a bound' },
  { number: 767, title: 'Reorganize String', relation: 'similar_to', pattern: 'check a rearrangement rule against the values present' },
];

const CODE = `def max_k_to_sort(perm):
    n = len(perm)
    if perm == sorted(perm):
        return 0
    best = -1
    for k in range(n - 1, -1, -1):       # try the largest allowed k first
        parent = list(range(n))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        for i in range(n):
            for j in range(i + 1, n):
                if (i & j) == k and (perm[i] & perm[j]) == k:
                    parent[find(i)] = find(j)   # a legal swap joins the two positions
        ok = all(find(i) == find(perm[i] - 1) for i in range(n))
        if ok:
            best = k
            break
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Search over k with a swap-group check',
  templateName: 'bitwise-swap-groups',
  title: 'Maximum k to sort a permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Swap rule', text: 'Change the legal-swap test when the rule uses another bit operation.' },
    { name: 'Search order', text: 'Test candidates in another order when the question asks for the smallest k.' },
  ],
  patterns: [
    { name: 'Groups by swap', text: 'Positions joined by legal swaps can be reordered freely inside the group.' },
    { name: 'Largest first', text: 'Trying the largest candidate first stops at the first valid one.' },
  ],
};
