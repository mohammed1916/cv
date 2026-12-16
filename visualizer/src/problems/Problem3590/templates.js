// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree walk: each node stores its root path XOR, and a subtree's values are sorted for the k-th query.

const SIMILAR = [
  { number: 1803, title: 'Count Pairs With XOR in a Range', relation: 'similar_to', pattern: 'XOR values counted in a sorted or trie structure' },
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'XOR of values along paths' },
];

const CODE = `def kth_smallest_path_xor(children, weight, root, query_node, k):
    # path_xor[v] is the XOR of edge weights from the root to v
    path_xor = {root: 0}
    stack = [root]
    while stack:
        u = stack.pop()
        for v in children.get(u, []):
            path_xor[v] = path_xor[u] ^ weight[(u, v)]
            stack.append(v)
    # collect the subtree of query_node by walking down from it
    subtree = []
    stack = [query_node]
    while stack:
        u = stack.pop()
        subtree.append(path_xor[u])
        stack.extend(children.get(u, []))
    distinct = sorted(set(subtree))
    return distinct[k - 1] if k <= len(distinct) else -1
`;

export const template = {
  category: 'Tree',
  pattern: 'Root XOR per node, sorted subtree values',
  templateName: 'root-xor-subtree-kth',
  title: 'k-th smallest distinct path XOR in a subtree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Subtree', text: 'Change the subtree root when the query asks about another node.' },
    { name: 'Distinct rule', text: 'Keep repeated values when the question counts them.' },
    { name: 'Query count', text: 'Store sorted values per subtree when many queries share the tree.' },
  ],
  patterns: [
    { name: 'Prefix XOR on tree', text: 'Each node stores the XOR from the root once, then reuses it.' },
    { name: 'Sorted subtree values', text: 'Sorting the subtree values makes the k-th query a lookup.' },
  ],
};
