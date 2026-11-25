// Pre-order DFS with 'N' markers for missing children. Deserialize consumes the tokens in the
// same order, so the marker positions rebuild the same shape. Equal values alone do not fix a shape.
import { fromLevelOrder, parseTreeInput, toLevelOrder } from '../../components/shared/binaryTree.js'

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the pre-order walk at the root. Each visited node writes its value; each missing child writes N.' },
  { id: 'serialize', label: 'Serialize', description: 'Write the current node or N, then recurse into left and right in that order.' },
  { id: 'serialize_done', label: 'String ready', description: 'The whole tree is now one comma-separated string.' },
  { id: 'deserialize', label: 'Deserialize', description: 'Read the next token. N returns no node; a value creates a node and then builds its left and right subtrees.' },
  { id: 'done', label: 'Rebuilt', description: 'The rebuilt tree has the same level-order array as the input.' },
]

// Input: LeetCode-style level order, for example [1,2,3,null,4]. Official bounds are not verified locally.
export function parseInput(text) {
  return toLevelOrder(parseTreeInput(text))
}

// The trace works on the nested tree; frames carry path ids and plain values only.
export function buildTrace(values) {
  const root = fromLevelOrder(values)
  const frames = []
  const tokens = []
  const visited = []
  const snap = fields => ({
    tokens: [...tokens],
    visited: [...visited],
    current: null,
    currentMissing: false,
    serialized: null,
    pointer: null,
    built: [],
    rebuilt: null,
    ...fields,
  })

  frames.push(snap({ phase: 'init', activeLine: 2, message: 'Start the pre-order walk with an empty token list.' }))

  const dfs = (node, path) => {
    if (node === null) {
      tokens.push('N')
      visited.push(path)
      frames.push(snap({ phase: 'serialize', activeLine: 4, current: path, currentMissing: true, message: 'This child is missing: write N.' }))
      return
    }
    tokens.push(String(node.val))
    visited.push(path)
    frames.push(snap({ phase: 'serialize', activeLine: 5, current: path, message: `Write ${node.val}.` }))
    dfs(node.left, path + 'L')
    dfs(node.right, path + 'R')
  }
  dfs(root, '')

  const serialized = tokens.join(',')
  frames.push(snap({ phase: 'serialize_done', activeLine: 8, serialized, message: `Serialized: "${serialized}".` }))

  frames.push(snap({ phase: 'deserialize', activeLine: 10, serialized, message: 'Split the string into tokens; the read pointer starts at 0.' }))
  const parts = serialized.split(',')
  let pointer = 0
  const built = []
  const build = path => {
    const index = pointer
    const token = parts[index]
    pointer += 1
    frames.push(snap({ phase: 'deserialize', activeLine: 12, serialized, pointer: index, current: path, built: built.map(node => ({ ...node })),
      message: `Read token ${token}${path === '' ? ' for the root' : ` for ${path}`}.` }))
    if (token === 'N') {
      frames.push(snap({ phase: 'deserialize', activeLine: 13, serialized, pointer: index, current: path, currentMissing: true, built: built.map(node => ({ ...node })),
        message: 'N: no node here.' }))
      return null
    }
    const node = { val: Number(token), left: null, right: null }
    built.push({ path, value: node.val })
    frames.push(snap({ phase: 'deserialize', activeLine: 14, serialized, pointer: index, current: path, built: built.map(node => ({ ...node })),
      message: `Create node ${node.val}.` }))
    node.left = build(path + 'L')
    node.right = build(path + 'R')
    return node
  }
  const rebuiltRoot = build('')

  const rebuilt = toLevelOrder(rebuiltRoot)
  frames.push(snap({ phase: 'done', activeLine: 17, serialized, built: built.map(node => ({ ...node })), rebuilt,
    message: `Rebuilt the tree: ${rebuilt.length === 0 ? 'empty tree' : JSON.stringify(rebuilt)}.` }))
  return { input: toLevelOrder(root), result: { serialized, rebuilt }, frames }
}

export const code = [
  'FUNCTION serialize(root)',
  '  tokens ← empty list',
  '  FUNCTION dfs(node)',
  "    IF node is null THEN APPEND 'N' TO tokens, then RETURN",
  '    APPEND node.val TO tokens',
  '    dfs(node.left); dfs(node.right)',
  '  dfs(root)',
  "  RETURN join(tokens, ',')",
  'FUNCTION deserialize(data)',
  "  tokens ← split(data, ','); pointer ← 0",
  '  FUNCTION build()',
  '    token ← tokens[pointer]; pointer ← pointer + 1',
  "    IF token = 'N' THEN RETURN null",
  '    node ← new node with value token',
  '    node.left ← build(); node.right ← build()',
  '    RETURN node',
  '  RETURN build()',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def serialize(root):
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

def deserialize(data):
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
    return build()`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 13, 6: 14, 7: 16, 8: 17, 9: 19, 10: 20, 11: 22, 12: 24, 13: 26, 14: 28, 15: 29, 16: 31, 17: 32 }
