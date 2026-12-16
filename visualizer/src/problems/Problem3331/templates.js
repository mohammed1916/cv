// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree walk with a stack: each node's subtree size is added to its effective parent after the changes.

export const template = {
  category: 'Tree',
  pattern: 'Subtree sizes with a DFS',
  templateName: 'subtree-size-dfs',
  title: 'Find subtree sizes after changes',
  similarProblems: [
    { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combine values from child subtrees' },
    { number: 110, title: 'Balanced Binary Tree', relation: 'similar_to', pattern: 'post-order computation on a tree' },
  ],
  code: `def subtree_sizes(parent):
    n = len(parent)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parent[v]].append(v)
    size = [1] * n
    # post-order: each node adds its size to its parent
    order = []
    stack = [0]
    while stack:
        u = stack.pop()
        order.append(u)
        stack.extend(children[u])
    for u in reversed(order):
        if u != 0:
            size[parent[u]] += size[u]
    return size
`,
  commonChanges: [
    { name: 'Parent change', text: 'When a parent changes, move the subtree size to the new parent in the same order.' },
  ],
  patterns: [
    { name: 'Post-order sizes', text: 'Children are summed before their parent is read.' },
  ],
};
