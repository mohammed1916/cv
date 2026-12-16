// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Peel layers by the most connected node.
const CODE = "def count_tree_reconstructions(pairs):\n    adj = {}\n    for x, y in pairs:\n        adj.setdefault(x, set()).add(y)\n        adj.setdefault(y, set()).add(x)\n    parent = {}\n    state = {'ways': 1}\n\n    def solve(group, above):\n        members = set(group)\n        universal = [v for v in group if len(adj[v] & members) == len(group) - 1]\n        if not universal:\n            return False\n        if len(universal) >= 2:\n            state['ways'] = 2\n        bottom = above\n        for u in universal:\n            parent[u] = bottom\n            bottom = u\n        universal_set = set(universal)\n        rest = [v for v in group if v not in universal_set]\n        rest_set = set(rest)\n        seen = set()\n        for v in rest:\n            if v in seen:\n                continue\n            part = []\n            stack = [v]\n            seen.add(v)\n            while stack:\n                x = stack.pop()\n                part.append(x)\n                for w in adj[x]:\n                    if w in rest_set and w not in seen:\n                        seen.add(w)\n                        stack.append(w)\n            if not solve(part, bottom):\n                return False\n        return True\n\n    nodes = sorted(adj)\n    if not solve(nodes, None):\n        return 0\n    related = set()\n    for v in nodes:\n        p = parent.get(v)\n        while p is not None:\n            related.add(frozenset((v, p)))\n            p = parent.get(p)\n    wanted = {frozenset(pair) for pair in map(tuple, pairs)}\n    if related != wanted:\n        return 0\n    return min(state['ways'], 2)\n";

export const template = {
  category: 'Graph',
  pattern: 'Peel layers by the most connected node',
  templateName: 'number-of-ways-to-reconstruct-a-tree',
  title: 'Number Of Ways To Reconstruct A Tree',
  similarProblems: [
    { number: 105, title: 'Construct Binary Tree from Preorder and Inorder Traversal', relation: 'general_pattern', pattern: 'rebuild a tree from partial order information' },
    { number: 1569, title: 'Number of Ways to Reorder Array to Get Same BST', relation: 'general_pattern', pattern: 'count the ways to build a tree' },
    { number: 802, title: 'Find Eventual Safe States', relation: 'general_pattern', pattern: 'reasoning layer by layer on a graph' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Rooted forest', text: 'Allow several roots and count each separately.' },
    { name: 'Different tie rule', text: 'Equal degree between two nodes doubles the count.' },
    { name: 'Invalid input', text: 'Return zero when some node is not covered by an ancestor.' },
  ],
  patterns: [
    { name: 'Choose the root', text: 'The node related to everyone must sit at the top of its group.' },
    { name: 'Parent has more neighbours', text: 'A parent must have at least as many related nodes as its child.' },
    { name: 'Equal sets mean two choices', text: 'Two nodes with the same related set can swap, so the count is more than one.' },
  ],
};
