// Recursive mirror: at every node, swap its two children, then mirror each child subtree.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the root. An empty tree has nothing to swap.' },
  { id: 'visit', label: 'Visit node', description: 'A null node is an empty subtree and returns at once. Otherwise the node is processed.' },
  { id: 'swap', label: 'Swap children', description: 'Exchange the left and right child of this node.' },
  { id: 'descend', label: 'Mirror a child', description: 'Recurse into the left child, then into the right child.' },
  { id: 'return', label: 'Subtree done', description: 'Both children are mirrored, so this subtree is finished.' },
  { id: 'done', label: 'Complete', description: 'Every node has had its children swapped. The mirrored tree is shown in level order.' },
]

const VALUE_LIMIT = 100
const NODE_LIMIT = 100

// Builds nodes from a level-order array with null for a missing child (the usual serialisation).
// Node ids are creation order; children are consumed left, then right, level by level.
export function buildTree(values) {
  const nodes = []
  if (values.length === 0) return { root: null, nodes }
  const make = val => {
    nodes.push({ id: nodes.length, val, left: null, right: null })
    return nodes.length - 1
  }
  const root = make(values[0])
  const queue = [root]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    const id = queue[head]
    for (const side of ['left', 'right']) {
      if (next >= values.length) break
      const val = values[next++]
      if (val !== null) {
        const child = make(val)
        nodes[id][side] = child
        queue.push(child)
      }
    }
  }
  if (values.slice(next).some(val => val !== null)) throw new Error('Some values are left over after the last node that can have children.')
  return { root, nodes }
}

// Official rules: at most 100 nodes, and each value is an integer from -100 to 100.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter the tree in level order as a JSON array, using null for a missing child, for example [4, 2, null, 1].')
  }
  if (!Array.isArray(values)) throw new Error('The tree must be a JSON array in level order.')
  values.forEach((val, index) => {
    if (val !== null && (!Number.isInteger(val) || val < -VALUE_LIMIT || val > VALUE_LIMIT)) {
      throw new Error(`Entry ${index + 1} must be null or an integer from -100 to 100.`)
    }
  })
  if (values.length > 0 && values[0] === null) throw new Error('The root (the first entry) cannot be null when the tree is not empty.')
  const { nodes } = buildTree(values)
  if (nodes.length > NODE_LIMIT) throw new Error('A tree may have at most 100 nodes.')
  return values
}

// Level-order serialisation of a tree (null for a missing child, trailing nulls removed).
export function serialize(root, nodes) {
  if (root === null) return []
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const id = queue[head]
    if (id === null) {
      out.push(null)
      continue
    }
    out.push(nodes[id].val)
    queue.push(nodes[id].left, nodes[id].right)
  }
  while (out.length > 0 && out[out.length - 1] === null) out.pop()
  return out
}

export function buildTrace(values) {
  const { root, nodes } = buildTree(values)
  const frames = []
  const path = []
  const swapped = []
  const snap = (phase, activeLine, message, node) => frames.push({
    phase, activeLine, message, node,
    root, path: [...path], swapped: [...swapped], tree: nodes.map(entry => ({ ...entry })),
  })

  function mirror(id) {
    if (id === null) {
      snap('visit', 2, 'Empty subtree: return null.', null)
      return
    }
    const node = nodes[id]
    path.push(id)
    snap('visit', 2, `Visit node ${node.val}; it is not null, so continue.`, id)
    ;[node.left, node.right] = [node.right, node.left]
    swapped.push(id)
    snap('swap', 3, `Swap the children of ${node.val}: left and right exchange places.`, id)
    snap('descend', 4, `Mirror the left subtree of ${node.val}.`, id)
    mirror(node.left)
    snap('descend', 5, `Mirror the right subtree of ${node.val}.`, id)
    mirror(node.right)
    path.pop()
    snap('return', 6, `Both subtrees of ${node.val} are mirrored; return.`, id)
  }

  snap('init', 1, root === null ? 'Empty tree: nothing to invert.' : `Start at the root ${nodes[root].val}.`, root)
  mirror(root)
  const result = serialize(root, nodes)
  snap('done', 6, `Done. Level order of the mirrored tree: [${result.map(val => val === null ? 'null' : val).join(', ')}].`, null)
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION invert(node)',
  '  IF node is null THEN RETURN null',
  '  SWAP node.left AND node.right',
  '  invert(node.left)',
  '  invert(node.right)',
  '  RETURN node',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def invert_tree(node):
    if node is None:
        return None
    node.left, node.right = node.right, node.left
    invert_tree(node.left)
    invert_tree(node.right)
    return node`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 11, 5: 12, 6: 13 }
