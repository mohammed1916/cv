// Post-order DFS: depth(node) returns the longest downward path length in nodes.
// At each node, left + right is the number of edges on the best path that bends through that node.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the best diameter to 0 before any node is visited.' },
  { id: 'call', label: 'Visit node', description: 'Enter depth(node). An empty child returns 0 at once.' },
  { id: 'right', label: 'Left done', description: 'The left subtree returned its depth. Now recurse into the right subtree.' },
  { id: 'combine', label: 'Update best', description: 'Both depths are known. left + right edges is the path through this node.' },
  { id: 'return', label: 'Return depth', description: 'Return 1 + max(left, right) to the parent, so the parent can use this depth.' },
  { id: 'done', label: 'Complete', description: 'Every node has been visited, so best is the diameter.' },
]

// Official (verified): the number of nodes is in [1, 10^4] and -100 <= Node.val <= 100.
// Visual limit: the tree view draws up to 31 nodes.
export const VISUAL_LIMIT = 31

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON level-order array, such as [1,null,2,3].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array.')
  if (values.length > 0 && values[0] === null) throw new Error('The root cannot be null.')
  const nodes = values.filter(value => value !== null)
  if (!nodes.every(value => Number.isInteger(value) && value >= -100 && value <= 100)) {
    throw new Error('Node values must be integers from -100 to 100.')
  }
  if (nodes.length > 10000) throw new Error('The official limit is 10^4 nodes.')
  if (nodes.length > VISUAL_LIMIT) throw new Error(`Visual limit: this view draws up to ${VISUAL_LIMIT} nodes.`)
  return values
}

// Level-order array (null marks a missing child) -> linked nodes. Ids follow level order.
export function buildTree(values) {
  if (values.length === 0 || values[0] === null) return null
  let nextId = 0
  const make = val => ({ id: nextId++, val, left: null, right: null })
  const root = make(values[0])
  const queue = [root]
  let i = 1
  while (queue.length > 0 && i < values.length) {
    const node = queue.shift()
    if (i < values.length && values[i] !== null) {
      node.left = make(values[i])
      queue.push(node.left)
    }
    i++
    if (i < values.length && values[i] !== null) {
      node.right = make(values[i])
      queue.push(node.right)
    }
    i++
  }
  return root
}

// Positions for the scene: in-order x (0..1) and depth y, with child ids for drawing edges.
export function layoutTree(values) {
  const nodes = []
  let order = 0
  function walk(node, depth) {
    if (!node) return
    walk(node.left, depth + 1)
    nodes.push({ id: node.id, val: node.val, depth, x: 0, leftId: node.left?.id ?? null, rightId: node.right?.id ?? null, order: order++ })
    walk(node.right, depth + 1)
  }
  walk(buildTree(values), 0)
  nodes.forEach(node => { node.x = (node.order + 1) / (nodes.length + 1) })
  return nodes
}

export function buildTrace(values) {
  const frames = []
  const depths = {}
  let best = 0
  const push = fields => frames.push({ best, depths: { ...depths }, activeId: null, leftDepth: null, rightDepth: null, pathEdges: null, ...fields })

  push({ phase: 'init', activeLine: 2, message: 'Start with best = 0.' })

  function depth(node) {
    if (!node) {
      push({ phase: 'call', activeLine: 4, message: 'An empty child returns depth 0.' })
      return 0
    }
    push({ phase: 'call', activeLine: 4, activeId: node.id, message: `Visit node ${node.val}. Recurse into its left subtree first.` })
    const left = depth(node.left)
    push({ phase: 'right', activeLine: 6, activeId: node.id, leftDepth: left, message: `Left depth of ${node.val} is ${left}. Recurse into its right subtree.` })
    const right = depth(node.right)
    best = Math.max(best, left + right)
    push({ phase: 'combine', activeLine: 7, activeId: node.id, leftDepth: left, rightDepth: right, pathEdges: left + right,
      message: `Path through ${node.val} has ${left} + ${right} = ${left + right} edges. Best is ${best}.` })
    const current = 1 + Math.max(left, right)
    depths[node.id] = current
    push({ phase: 'return', activeLine: 8, activeId: node.id, leftDepth: left, rightDepth: right, pathEdges: left + right,
      message: `Return depth ${current} for node ${node.val}.` })
    return current
  }

  depth(buildTree(values))
  push({ phase: 'done', activeLine: 10, message: `Done. The diameter is ${best} edges.` })
  return { input: values, result: best, frames }
}

export const code = [
  'FUNCTION diameterOfBinaryTree(root)',
  '  best ← 0',
  '  FUNCTION depth(node)',
  '    IF node is empty THEN RETURN 0',
  '    left ← depth(node.left)',
  '    right ← depth(node.right)',
  '    best ← max(best, left + right)',
  '    RETURN 1 + max(left, right)',
  '  depth(root)',
  '  RETURN best',
]

export const python = `class Solution:
    def diameterOfBinaryTree(self, root):
        best = 0
        def depth(node):
            nonlocal best
            if not node:
                return 0
            left = depth(node.left)
            right = depth(node.right)
            best = max(best, left + right)
            return 1 + max(left, right)
        depth(root)
        return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 6, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13 }
