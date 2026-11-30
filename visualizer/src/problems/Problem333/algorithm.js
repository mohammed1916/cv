// Postorder dynamic programming. Each node reports (isBST, min, max, size) for the subtree rooted there. A node whose
// children are BSTs and whose value sits strictly between the left max and the right min forms a larger BST. Otherwise
// the node is not a BST root, and its size is the best BST found below it.

export const phases = [
  { id: 'init', label: 'Start', description: 'best = 0. Start the postorder walk; children report before their parent.' },
  { id: 'visit', label: 'Check node', description: 'Both children have reported. Test whether left.max < value < right.min, with both children BSTs.' },
  { id: 'valid', label: 'Valid BST', description: 'The subtree rooted here is a BST. Its size may improve best.' },
  { id: 'invalid', label: 'Not a BST', description: 'This subtree is not a BST, so it cannot be counted. Report the largest BST below it.' },
  { id: 'done', label: 'Complete', description: 'The postorder walk is finished. Return the best size.' },
]

// Official constraints for this problem were not checked against the local statement copy (no matching raw file was
// found), so these bounds are unverified: at most 10^4 nodes and values in the signed 32-bit range.
const MAX_NODES = 10000
const MIN_VALUE = -(2 ** 31)
const MAX_VALUE = 2 ** 31 - 1

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim() || '[]')
  } catch (error) {
    throw new Error(error.message)
  }
  if (!Array.isArray(values)) throw new Error('Input must be a level-order array, e.g. [10,5,15,1,8,null,7].')
  if (values.length > MAX_NODES * 2 + 1) throw new Error('The level-order array is too long for this visual.')
  values.forEach((value, index) => {
    if (value === null) return
    if (!Number.isInteger(value) || value < MIN_VALUE || value > MAX_VALUE) {
      throw new Error(`Entry ${index} must be null or an integer in the 32-bit range.`)
    }
    if (index > 0 && values[Math.floor((index - 1) / 2)] === null) {
      throw new Error(`Entry ${index} has a missing parent, so it cannot be placed in the tree.`)
    }
  })
  const count = values.filter(value => value !== null).length
  if (count > MAX_NODES) throw new Error(`The tree may have at most ${MAX_NODES} nodes.`)
  return { values }
}

// Node ids are array indexes, so the scene can lay the tree out with the same ids.
export function buildNodes(values) {
  if (values.length === 0 || values[0] === null) return null
  const nodes = values.map((value, id) => (value === null ? null : { id, val: value, left: null, right: null }))
  nodes.forEach((node, id) => {
    if (!node) return
    if (2 * id + 1 < nodes.length && nodes[2 * id + 1]) node.left = nodes[2 * id + 1]
    if (2 * id + 2 < nodes.length && nodes[2 * id + 2]) node.right = nodes[2 * id + 2]
  })
  return nodes[0]
}

export function buildTrace(input) {
  const root = buildNodes(input.values)
  const frames = []
  let best = 0
  const computed = {}
  const push = fields => frames.push({
    best,
    current: null,
    computed: { ...computed },
    left: null,
    right: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: 'We check each node after its children and repeat until every node has been checked. best starts at zero and grows whenever a valid subtree is larger.', compare: null, message: 'best = 0. Start the postorder walk; each subtree reports (isBST, min, max, size).' })

  // Returns (isBST, min, max, size) for the subtree at node. An empty subtree is a BST of size 0.
  function postorder(node) {
    if (!node) return { isBST: true, min: Infinity, max: -Infinity, size: 0 }
    const left = postorder(node.left)
    const right = postorder(node.right)
    const isBinarySearchTree = left.isBST && right.isBST && left.max < node.val && node.val < right.min
    push({ phase: 'visit', activeLine: 7, current: node.id, left, right,
      why: `Node ${node.val} waits for its children. Its test is left.max < ${node.val} < right.min, with both sides BSTs.`,
      compare: { left: { label: 'Left max', value: fmt(left.max) }, right: { label: 'Node value', value: node.val }, op: left.max < node.val ? '<' : '>=', verdict: left.max < node.val ? 'The left side passes this half.' : 'The left side fails this half.' },
      message: `Node ${node.val}: children reported. Check ${fmt(left.max)} < ${node.val} < ${fmt(right.min)} with both children BSTs.` })
    if (isBinarySearchTree) {
      const size = left.size + right.size + 1
      best = Math.max(best, size)
      const result = { isBST: true, min: Math.min(left.min, node.val), max: Math.max(right.max, node.val), size }
      computed[node.id] = { isBST: true, size, min: result.min, max: result.max }
      push({ phase: 'valid', activeLine: 9, current: node.id, left, right,
        why: `Both sides are BSTs and the value fits between them, so this subtree of size ${size} is a BST. best may grow.`,
        compare: { left: { label: 'Subtree size', value: size }, right: { label: 'Best so far', value: best }, op: '<=', verdict: `${size} is at most ${best}, so best = ${best}.` },
        message: `Node ${node.val} roots a BST of size ${size}. best = ${best}.` })
      return result
    }
    const size = Math.max(left.size, right.size)
    computed[node.id] = { isBST: false, size }
    push({ phase: 'invalid', activeLine: 11, current: node.id, left, right,
      why: `Node ${node.val} breaks the BST rule, so its subtree is not counted. The largest BST below it has size ${size}, and that is passed up.`,
      compare: { left: { label: 'Largest BST below', value: size }, right: { label: 'Best so far', value: best }, op: '<=', verdict: 'This subtree is not a BST, so only the best below it counts.' },
      message: `Node ${node.val} is not a BST root. The largest BST below it has size ${size}.` })
    return { isBST: false, min: -Infinity, max: Infinity, size }
  }

  postorder(root)
  push({ phase: 'done', activeLine: 13, current: null, why: 'Every node has been checked, so best holds the largest BST size found.', compare: null, message: `Done. The largest BST subtree has size ${best}.` })
  return { input, result: best, frames }
}

function fmt(value) {
  if (value === Infinity) return '+inf'
  if (value === -Infinity) return '-inf'
  return String(value)
}

export const code = [
  'FUNCTION largestBSTSubtree(root)',
  '  best ← 0',
  '  FUNCTION postorder(node) RETURNS (isBST, min, max, size)',
  '    IF node is empty THEN RETURN (True, +∞, −∞, 0)',
  '    left ← postorder(node.left)',
  '    right ← postorder(node.right)',
  '    IF left.isBST AND right.isBST AND left.max < node.val < right.min THEN',
  '      size ← left.size + right.size + 1',
  '      best ← max(best, size)',
  '      RETURN (True, min(left.min, node.val), max(right.max, node.val), size)',
  '    RETURN (False, −∞, +∞, max(left.size, right.size))',
  '  postorder(root)',
  '  RETURN best',
]

export const python = `from math import inf

def largest_bst_subtree(root):
    best = 0
    def postorder(node):
        nonlocal best
        if not node:
            return True, inf, -inf, 0
        l_bst, l_min, l_max, l_size = postorder(node.left)
        r_bst, r_min, r_max, r_size = postorder(node.right)
        if l_bst and r_bst and l_max < node.val < r_min:
            size = l_size + r_size + 1
            best = max(best, size)
            return True, min(l_min, node.val), max(r_max, node.val), size
        return False, -inf, inf, max(l_size, r_size)
    postorder(root)
    return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 7, 5: 9, 6: 10, 7: 11, 8: 12, 9: 13, 10: 14, 11: 15, 12: 16, 13: 17 }
