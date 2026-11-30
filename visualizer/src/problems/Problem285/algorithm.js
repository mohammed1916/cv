// Inorder successor of a target in a binary search tree, found by one walk from the root.
// Input text: [treeLevelOrder, target]. The tree is a level-order array in heap layout:
// the children of index i are 2i+1 and 2i+2, and null marks a missing node.
// Official constraints: not verified (no cached statement text for this problem).
// Assumed for validation: a valid BST with distinct keys.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the root with no candidate successor yet.' },
  { id: 'compare', label: 'Compare', description: 'Compare the current node with the target.' },
  { id: 'candidate', label: 'Record candidate', description: 'The node is larger than the target, so it is the best successor so far.' },
  { id: 'go-left', label: 'Search left', description: 'A closer successor can only be in the left subtree.' },
  { id: 'go-right', label: 'Search right', description: 'The node is not larger than the target, so the successor lies to the right.' },
  { id: 'done', label: 'Result', description: 'The walk reached a missing node; the last recorded candidate is the answer.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: [treeLevelOrder, target].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2) throw new Error('Input must be [treeLevelOrder, target].')
  const [tree, target] = parsed
  if (!Array.isArray(tree) || tree.length === 0 || tree[0] === null) throw new Error('The tree needs a non-null root at position 0.')
  if (!tree.every(value => value === null || Number.isInteger(value))) throw new Error('Tree values must be integers or null.')
  if (!Number.isInteger(target)) throw new Error('Target must be an integer.')

  const inorder = []
  let reached = 0
  const walk = index => {
    if (index >= tree.length || tree[index] === null) return
    reached += 1
    walk(2 * index + 1)
    inorder.push(tree[index])
    walk(2 * index + 2)
  }
  walk(0)
  if (reached !== tree.filter(value => value !== null).length) throw new Error('Every non-null node needs a non-null parent.')
  for (let i = 1; i < inorder.length; i += 1) {
    if (inorder[i] <= inorder[i - 1]) throw new Error('The tree must be a binary search tree with distinct values (in-order must strictly increase).')
  }
  return { tree, target }
}

export function buildTrace({ tree, target }) {
  const frames = []
  let node = 0
  let successor = null
  let successorIndex = null
  const emit = (phase, activeLine, message, why, compare = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    target,
    tree: [...tree],
    current: node < tree.length && tree[node] !== null ? node : null,
    successor,
    successorIndex,
  })

  emit('init', 3, `Start at the root ${tree[0]} with no candidate yet.`,
    `We do this step and repeat it until the walk reaches a missing node. The walk starts at the root ${tree[0]}, and no candidate is recorded yet.`)
  while (node < tree.length && tree[node] !== null) {
    const value = tree[node]
    emit('compare', 5, `Compare ${value} with the target ${target}.`,
      `Node ${value} is the one we test against the target ${target}. We ask whether it is larger than the target.`,
      { left: { label: 'Node value', value }, right: { label: 'Target', value: target }, op: value > target ? '>' : '<=', verdict: value > target ? 'Larger, so it is a candidate successor.' : 'Not larger, so the successor must be to the right.' })
    if (value > target) {
      successor = value
      successorIndex = node
      emit('candidate', 6, `${value} is larger than ${target}: record it as the candidate.`,
        `${value} is larger than ${target}, so it is the best successor seen so far. It replaces the earlier candidate, if any.`)
      node = 2 * node + 1
      emit('go-left', 7, `A smaller candidate could still be in the left subtree.`,
        `Keys in the left subtree of ${successor} are smaller than ${successor}. A closer successor could hide there, so the walk moves to index ${node}.`)
    } else {
      node = 2 * node + 2
      emit('go-right', 9, `${value} is not larger than ${target}: the successor must be to the right.`,
        `${value} is not larger than ${target}, and so is everything in its left subtree. The walk moves right to index ${node}.`)
    }
  }
  emit('done', 10, successor === null
    ? `No node is larger than ${target}, so there is no successor.`
    : `The successor of ${target} is ${successor}.`,
    `The loop stops here because the walk reached a missing node, so no closer candidate can appear. ${successor === null ? `No node was larger than ${target}.` : `The last recorded candidate is ${successor}.`}`)
  return { input: { tree, target }, result: successor, frames }
}

export const code = [
  'FUNCTION inorderSuccessor(root, target)',
  '  successor ← NULL',
  '  node ← root',
  '  WHILE node is not NULL',
  '    IF node.value > target THEN',
  '      successor ← node',
  '      node ← node.left',
  '    ELSE',
  '      node ← node.right',
  '  RETURN successor',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_successor(root, target):
    successor = None
    node = root
    while node is not None:
        if node.val > target:
            successor = node
            node = node.left
        else:
            node = node.right
    return successor.val if successor is not None else None`

// Pseudocode line -> Python line (1-based), for every line a frame highlights.
export const pythonLineMap = { 1: 8, 2: 9, 3: 10, 4: 11, 5: 12, 6: 13, 7: 14, 8: 15, 9: 16, 10: 17 }
