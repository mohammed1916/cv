// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pre-order DFS method: write each node or a missing-child marker, then rebuild by reading the tokens in the same order.

const SIMILAR = [
  { number: 449, title: 'Serialize and Deserialize BST', relation: 'variation_of', pattern: 'the same encode and decode idea, but the ordering property lets the marker be dropped' },
  { number: 105, title: 'Construct Binary Tree from Preorder and Inorder Traversal', relation: 'similar_to', pattern: 'rebuild a tree by consuming a traversal in the same order it was written' },
  { number: 572, title: 'Subtree of Another Tree', relation: 'similar_to', pattern: 'serialize trees with null markers so that a subtree check becomes a substring check' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Codec:
    def serialize(self, root):
        tokens = []
        def dfs(node):
            if node is None:
                tokens.append('N')
                return
            tokens.append(str(node.val))
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return ','.join(tokens)

    def deserialize(self, data):
        tokens = data.split(',')
        pos = 0
        def build():
            nonlocal pos
            token = tokens[pos]
            pos += 1
            if token == 'N':
                return None
            node = TreeNode(int(token))
            node.left = build()
            node.right = build()
            return node
        return build()
`;

export const template = {
  category: 'Tree',
  pattern: 'Pre-order encoding with null markers',
  templateName: 'preorder-null-marker-codec',
  title: 'Serialize and deserialize binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Marker choice', text: 'Any token that cannot be a node value works as the missing-child marker; the encoder and decoder must agree on it.' },
    { name: 'Traversal order', text: 'Pre-order keeps the decoder simple because a node is always read before its subtrees. Other orders need extra information to know where each subtree ends.' },
    { name: 'Delimiter and values', text: 'If values can contain the delimiter or be large, use a length prefix or a safer separator, and parse each token with the same rule used to write it.' },
  ],
  patterns: [
    { name: 'Write every position', text: 'Missing children are written as markers, so the string records the exact shape and not only the values.' },
    { name: 'Read in the same order', text: 'The decoder consumes tokens in the order the encoder wrote them, so a single shared pointer rebuilds the same tree.' },
    { name: 'Recurse on the token stream', text: 'Each read either ends a branch with a marker or creates a node and then reads its two children, so the recursion mirrors the encoding.' },
  ],
};
