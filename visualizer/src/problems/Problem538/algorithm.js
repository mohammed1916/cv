// Replace every key with the sum of all keys greater than or equal to it, by visiting nodes in reverse in-order.
// Official constraints (verified against local-reference raw statement): up to 10^4 nodes, values from -10^4 to 10^4,
// all values unique, and the tree is a valid binary search tree.

// Visual limit only: the solver itself has no such limit.
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the running total to zero, then visit the root.' },
  { id: 'enter', label: 'Enter node', description: 'A call either receives a node or receives null and returns at once.' },
  { id: 'right', label: 'Right subtree', description: 'Larger keys come later in order, so their subtree is handled first.' },
  { id: 'update', label: 'Add to total', description: 'Add the current key to the running total.' },
  { id: 'assign', label: 'Store total', description: 'Replace the key with the running total.' },
  { id: 'left', label: 'Left subtree', description: 'Smaller keys are handled last, after the total covers every larger key.' },
  { id: 'done', label: 'Complete', description: 'Every key now holds the sum of keys at or above it.' },
]

// Builds the tree from LeetCode-style level order: each present node lists both children, with null for a missing one.
// Throws for a malformed list, such as a null root or leftover entries.
export function buildTree(values) {
  const nodes = []
  if (values.length === 0) return { nodes, rootId: null }
  if (values[0] === null) throw new Error('The first entry is the root, so it cannot be null.')
  const make = value => {
    nodes.push({ id: nodes.length, original: value, value, left: null, right: null })
    return nodes.length - 1
  }
  const rootId = make(values[0])
  const queue = [rootId]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    const id = queue[head]
    for (const side of ['left', 'right']) {
      if (next >= values.length) break
      const value = values[next]
      next += 1
      if (value !== null) {
        const child = make(value)
        nodes[id][side] = child
        queue.push(child)
      }
    }
  }
  if (next < values.length) throw new Error('Entries remain after every listed node has its children, so the level order is malformed.')
  return { nodes, rootId }
}

function inorderValues(nodes, rootId) {
  const out = []
  const walk = id => {
    if (id === null) return
    walk(nodes[id].left)
    out.push(nodes[id].value)
    walk(nodes[id].right)
  }
  walk(rootId)
  return out
}

// Level-order encoding of the current values, with trailing nulls removed.
function encode(nodes, rootId) {
  if (rootId === null) return []
  const out = [nodes[rootId].value]
  const queue = [rootId]
  for (let head = 0; head < queue.length; head++) {
    const node = nodes[queue[head]]
    for (const child of [node.left, node.right]) {
      if (child === null) out.push(null)
      else {
        out.push(nodes[child].value)
        queue.push(child)
      }
    }
  }
  while (out.length > 0 && out.at(-1) === null) out.pop()
  return out
}

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the tree as a JSON array in level order, such as [5,2,13] or [3,null,8].')
  }
  if (!Array.isArray(values)) throw new Error('Enter the tree as an array in level order.')
  for (const value of values) {
    if (value !== null && (!Number.isInteger(value) || Math.abs(value) > 10000)) {
      throw new Error('Official constraint: each value is an integer from -10^4 to 10^4, or null for a missing child.')
    }
  }
  const { nodes, rootId } = buildTree(values)
  if (values.filter(value => value !== null).length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this page animates at most ${VISUAL_LIMIT} nodes. The solver has no such limit.`)
  }
  const keys = inorderValues(nodes, rootId)
  for (let k = 1; k < keys.length; k++) {
    if (keys[k] <= keys[k - 1]) throw new Error('Not a binary search tree with unique values: in-order keys must strictly increase.')
  }
  return values
}

export function buildTrace(values) {
  const { nodes, rootId } = buildTree(values)
  const frames = []
  const visited = []
  let total = 0
  let focus = null

  const snap = (phase, activeLine, message, why = '') => frames.push({
    phase,
    activeLine,
    message,
    why,
    focus,
    total,
    visited: [...visited],
    rootId,
    nodes: nodes.map(node => ({
      id: node.id,
      original: node.original,
      value: node.value,
      left: node.left,
      right: node.right,
      state: node.id === focus ? 'current' : visited.includes(node.id) ? 'done' : 'waiting',
    })),
  })

  snap('init', 2, 'Start with total = 0, then call visit(root).', 'We visit every node and repeat until the walk reaches an empty child for every branch. Larger keys come first, so the running total already holds their sum when a smaller key is updated.')

  function visit(id) {
    if (id === null) {
      focus = null
      snap('enter', 4, 'visit(null): there is nothing to do, so return.', 'This branch has no node. The call stops here and returns, so control backtracks to the parent that made the call.')
      return
    }
    focus = id
    const original = nodes[id].value
    snap('enter', 4, `visit node ${original}.`, `We enter node ${original}. Its larger keys sit to the right, so the walk must handle the right subtree before the node itself.`)
    snap('right', 5, `Visit the right subtree of ${original} first.`, `All keys on the right are larger than ${original}. Handling them first makes the running total include them before ${original} is added.`)
    visit(nodes[id].right)
    focus = id
    total += nodes[id].value
    snap('update', 6, `total += ${original}, so total is ${total}.`, `The right subtree has already been added, so adding ${original} gives the sum of every key from ${original} upward: ${total}.`)
    nodes[id].value = total
    visited.push(id)
    snap('assign', 7, `Node ${original} now stores ${total}.`, `Store the running total in node ${original}. Its key is now the sum of keys at or above it, and the node is marked done.`)
    snap('left', 8, `Visit the left subtree of ${original}.`, `The left side holds only smaller keys. They are visited last, after the total already covers every larger key.`)
    visit(nodes[id].left)
    focus = null
  }

  visit(rootId)
  focus = null
  snap('done', 10, `Done. The largest key keeps its value; the total is ${total}.`, `The loop stops here because the walk has returned from the root and every node is visited. The total ${total} is the sum of all original keys.`)
  return { input: values, result: encode(nodes, rootId), frames }
}

export const code = [
  'FUNCTION bstToGst(root)',
  '  total ← 0',
  '  FUNCTION visit(node)',
  '    IF node is null THEN RETURN',
  '    visit(node.right)',
  '    total ← total + node.val',
  '    node.val ← total',
  '    visit(node.left)',
  '  visit(root)',
  '  RETURN root',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def bstToGst(root):
    total = 0
    def visit(node):
        nonlocal total
        if not node:
            return
        visit(node.right)
        total += node.val
        node.val = total
        visit(node.left)
    visit(root)
    return root`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 11, 5: 13, 6: 14, 7: 15, 8: 16, 9: 17, 10: 18 }
