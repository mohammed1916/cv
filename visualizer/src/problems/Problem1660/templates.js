// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a level-order check: the first node reached twice on one depth marks the defect.

const SIMILAR = [
  { number: 1644, title: 'Lowest Common Ancestor of a Binary Tree II', relation: 'similar_to', pattern: 'a walk that records each node parent' },
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'parent links and a tree walk' },
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'general_pattern', pattern: 'a queue that visits one level at a time' },
];

const CODE = `def correct_binary_tree(root):
    depth = {root: 0}
    parent = {root: None}
    queue = [root]
    for node in queue:                # queue grows while it is read
        d = depth[node]
        if node.right is not None and depth.get(node.right) == d:
            # the wrong pointer lands on a node already at this depth
            bad = node.right
            up = parent[node]
            if up.left is node:
                up.left = None
            else:
                up.right = None
            return root
        for child in (node.left, node.right):
            if child is not None:
                depth[child] = d + 1
                parent[child] = node
                queue.append(child)
    return root
`;

export const template = {
  category: 'Tree',
  pattern: 'Level scan for a misplaced pointer',
  templateName: 'level-scan-misplaced-pointer',
  title: 'Detach the node reached by a wrong pointer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Defect rule', text: 'Change the depth test when the wrong pointer is recognised another way.' },
    { name: 'Which side', text: 'Detach from the parent side that holds the bad child.' },
    { name: 'Multiple defects', text: 'Keep scanning after a fix when more than one pointer can be wrong.' },
  ],
  patterns: [
    { name: 'Depth as a key', text: 'Storing depth per node lets a single pass test every pointer.' },
    { name: 'Parent link', text: 'Remembering each parent makes the cut a one-step update.' },
    { name: 'First defect wins', text: 'The first pointer that breaks the depth rule is the one to remove.' },
  ],
};
