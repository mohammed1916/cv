// Count nodes of a complete binary tree by comparing the left and right spine heights.
// If the spines match, the subtree is perfect and holds 2^h - 1 nodes; otherwise recurse into both children.
// The visualizer builds the complete tree in heap order: node id has children 2id and 2id+1 when they are <= n.
// Official constraints (not verified against local-reference; from problem knowledge): 0 <= nodes <= 5 * 10^4.
// Visual note: the tree picture draws at most the first 31 ids; the algorithm itself runs for any allowed n.

export const phases = [
  { id: 'start', label: 'Start', description: 'A complete tree with n nodes is built; count without visiting every node.' },
  { id: 'empty', label: 'Empty child', description: 'The requested child position is past the last node, so it contributes 0.' },
  { id: 'measure', label: 'Measure spines', description: 'Walk the left spine and the right spine from the current node to get their heights.' },
  { id: 'perfect', label: 'Perfect subtree', description: 'Equal spine heights mean a perfect subtree with 2^h − 1 nodes. No recursion needed.' },
  { id: 'split', label: 'Recurse', description: 'Spine heights differ, so this node counts 1 and both children are counted recursively.' },
  { id: 'done', label: 'Complete', description: 'Return the total node count.' },
]

// Input text: the node count, for example  26
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Node count must be a non-negative integer.')
  const n = Number(trimmed)
  if (n > 50000) throw new Error('Node count must be at most 50000.')
  return n
}

function spineIds(id, n, direction) {
  const out = []
  let cur = id
  while (cur <= n) {
    out.push(cur)
    cur = direction === 'left' ? cur * 2 : cur * 2 + 1
  }
  return out
}

function subtreeIds(id, n) {
  const out = []
  const stack = [id]
  while (stack.length) {
    const cur = stack.pop()
    if (cur > n) continue
    out.push(cur)
    stack.push(cur * 2, cur * 2 + 1)
  }
  return out
}

export function buildTrace(n) {
  const frames = []
  const visited = []
  const calls = []
  const push = fields => frames.push({
    n,
    visited: [...visited],
    calls: calls.map(call => ({ ...call })),
    focus: null, depth: 0, lh: null, rh: null, leftSpine: [], rightSpine: [], perfectIds: [],
    ...fields,
  })

  push({ phase: 'start', activeLine: 1, message: `Complete binary tree with ${n} node(s). Count without visiting every node.` })

  // Returns the subtree count for heap position `id`. `line` records which pseudocode line produced the return.
  function countNodes(id, depth) {
    if (id > n) {
      calls.push({ id, depth, kind: 'empty', note: 'no node here → 0' })
      push({ phase: 'empty', activeLine: 2, focus: id, depth, message: `Position ${id} is past the last node → contributes 0.` })
      return 0
    }
    visited.push(id)
    const leftSpine = spineIds(id, n, 'left')
    const rightSpine = spineIds(id, n, 'right')
    const lh = leftSpine.length
    const rh = rightSpine.length
    push({ phase: 'measure', activeLine: 3, focus: id, depth, lh, rh, leftSpine, rightSpine,
      message: `At node ${id}: left spine height ${lh}, right spine height ${rh}.` })
    if (lh === rh) {
      const count = (1 << lh) - 1
      calls.push({ id, depth, kind: 'perfect', note: `2^${lh} − 1 = ${count}` })
      push({ phase: 'perfect', activeLine: 4, focus: id, depth, lh, rh, leftSpine, rightSpine, perfectIds: subtreeIds(id, n),
        message: `Heights equal (${lh}): subtree at ${id} is perfect with 2^${lh} − 1 = ${count} nodes.` })
      return count
    }
    calls.push({ id, depth, kind: 'split', note: `heights ${lh} ≠ ${rh}: 1 + left + right` })
    push({ phase: 'split', activeLine: 5, focus: id, depth, lh, rh, leftSpine, rightSpine,
      message: `Heights differ (${lh} vs ${rh}) at node ${id}: count it, then count both children.` })
    const left = countNodes(id * 2, depth + 1)
    const right = countNodes(id * 2 + 1, depth + 1)
    return 1 + left + right
  }

  if (n === 0) {
    push({ phase: 'done', activeLine: 2, message: 'Empty tree: return 0.', result: 0 })
    return { input: n, result: 0, frames }
  }
  const result = countNodes(1, 0)
  push({ phase: 'done', activeLine: 5, focus: null, message: `Total nodes = ${result}. Visited ${visited.length} position(s) on the way.`, result })
  return { input: n, result, frames }
}

export const code = [
  'FUNCTION countNodes(root)',
  '  IF root is empty THEN RETURN 0',
  '  lh ← spineHeight(root, left); rh ← spineHeight(root, right)',
  '  IF lh = rh THEN RETURN 2^lh − 1',
  '  RETURN 1 + countNodes(root.left) + countNodes(root.right)',
  'FUNCTION spineHeight(node, direction)',
  '  h ← 0; WHILE node is not empty: h ← h + 1, node ← child in direction; RETURN h',
]

export const python = `class TreeNode:
    def __init__(self, left=None, right=None):
        self.left = left
        self.right = right

def count_nodes(root):
    if root is None:
        return 0
    lh = left_height(root)
    rh = right_height(root)
    if lh == rh:
        return (1 << lh) - 1
    return 1 + count_nodes(root.left) + count_nodes(root.right)

def left_height(node):
    h = 0
    while node:
        h += 1
        node = node.left
    return h

def right_height(node):
    h = 0
    while node:
        h += 1
        node = node.right
    return h`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 6, 2: 7, 3: 9, 4: 11, 5: 13, 6: 15, 7: 17 }
