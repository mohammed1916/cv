// DFS with bounds: every node must lie strictly between the bounds inherited from its ancestors.
// The left subtree inherits the upper bound node.val; the right subtree inherits the lower bound node.val.
export const phases = [
  { id: 'empty', label: 'Empty subtree', description: 'An empty subtree has nothing to violate, so it counts as valid.' },
  { id: 'check', label: 'Check bounds', description: 'Compare this node with the open interval inherited from its ancestors.' },
  { id: 'invalid', label: 'Out of bounds', description: 'The node is not strictly inside its interval, so the tree is not a valid BST.' },
  { id: 'recurse-left', label: 'Left subtree', description: 'Left descendants must be less than this node, so the upper bound becomes this value.' },
  { id: 'recurse-right', label: 'Right subtree', description: 'Right descendants must be greater than this node, so the lower bound becomes this value.' },
  { id: 'done', label: 'Complete', description: 'Every node passed its bounds check, so the tree is a valid BST.' },
]

const INT_MIN = -(2 ** 31)
const INT_MAX = 2 ** 31 - 1
// Visual limit (labelled): at most 31 array entries so each frame's tree stays readable.
const VISUAL_LIMIT = 31

// Builds nodes from a LeetCode-style level-order array, where null marks a missing child.
// Returns the root and the index after the last slot that was used.
export function buildTree(arr) {
  const make = (index) => ({ id: index, val: arr[index], left: null, right: null })
  const root = make(0)
  const queue = [root]
  let next = 1
  while (queue.length && next < arr.length) {
    const node = queue.shift()
    if (next < arr.length && arr[next] != null) { node.left = make(next); queue.push(node.left) }
    next++
    if (next < arr.length && arr[next] != null) { node.right = make(next); queue.push(node.right) }
    next++
  }
  return { root, used: Math.min(next, arr.length) }
}

export function parseInput(text) {
  let arr
  try {
    arr = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use a JSON array in level order, for example [5,1,4,null,null,3,6].')
  }
  if (!Array.isArray(arr)) throw new Error('The input must be a JSON array.')
  if (arr.length === 0 || arr[0] == null) throw new Error('The first entry must be the root value, so the tree has at least one node.')
  if (arr.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} array entries.`)
  for (const value of arr) {
    if (value === null) continue
    if (!Number.isInteger(value) || value < INT_MIN || value > INT_MAX) throw new Error('Node values must be integers from -2^31 to 2^31 - 1.')
  }
  const { used } = buildTree(arr)
  if (arr.slice(used).some(value => value != null)) throw new Error('The array has values after the tree is already complete.')
  return arr
}

// Static layout for drawing: in-order position gives x, depth gives y.
function layout(root) {
  const nodes = []
  const walk = (node, depth) => {
    if (!node) return
    walk(node.left, depth + 1)
    nodes.push({ id: node.id, val: node.val, depth, left: node.left?.id ?? null, right: node.right?.id ?? null })
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  nodes.forEach((node, index) => { node.x = index + 1; node.y = node.depth })
  return nodes
}

export function buildTrace(arr) {
  const { root } = buildTree(arr)
  const nodes = layout(root)
  const frames = []
  const passed = []
  let failedId = null

  const frame = fields => frames.push({ activeId: null, low: null, high: null, result: null, passed: [...passed], failedId, why: null, compare: null, ...fields })
  const bound = value => (value === -Infinity ? '-∞' : value === Infinity ? '+∞' : String(value))

  function check(node, low, high) {
    if (!node) {
      frame({ phase: 'empty', activeLine: 3, low, high, message: `Empty subtree in (${bound(low)}, ${bound(high)}): valid.`,
        why: `This subtree is empty, so no node here can break the rule. It passes within (${bound(low)}, ${bound(high)}).` })
      return true
    }
    frame({ phase: 'check', activeLine: 4, activeId: node.id, low, high,
      message: `Check ${node.val}: it must be strictly inside (${bound(low)}, ${bound(high)}).`,
      why: `${node.val} must sit strictly between ${bound(low)} and ${bound(high)}, the bounds passed down from its ancestors.`,
      compare: { left: { label: 'Value', value: node.val }, right: { label: 'Lower bound', value: bound(low) }, op: '>', verdict: node.val > low ? 'Above the lower bound, so the upper bound is checked next.' : 'Not above the lower bound, so this node fails.' } })
    if (node.val <= low || node.val >= high) {
      failedId = node.id
      const beyondLow = node.val <= low
      frame({ phase: 'invalid', activeLine: 4, activeId: node.id, low, high,
        message: `${node.val} is not strictly inside (${bound(low)}, ${bound(high)}), so return false.`,
        why: beyondLow
          ? `The loop stops here because ${node.val} is at or below the lower bound ${bound(low)}, so the tree cannot be a BST.`
          : `The loop stops here because ${node.val} is at or above the upper bound ${bound(high)}, so the tree cannot be a BST.`,
        compare: beyondLow
          ? { left: { label: 'Value', value: node.val }, right: { label: 'Lower bound', value: bound(low) }, op: '<=', verdict: 'Not strictly above the lower bound, so return false.' }
          : { left: { label: 'Value', value: node.val }, right: { label: 'Upper bound', value: bound(high) }, op: '>=', verdict: 'Not strictly below the upper bound, so return false.' } })
      return false
    }
    passed.push(node.id)
    frame({ phase: 'recurse-left', activeLine: 5, activeId: node.id, low, high,
      message: `${node.val} passes. Check the left subtree with upper bound ${node.val}.`,
      why: `${node.val} is inside its bounds, so everything on its left must be smaller than ${node.val}. The left subtree gets upper bound ${node.val}.` })
    if (!check(node.left, low, node.val)) return false
    frame({ phase: 'recurse-right', activeLine: 6, activeId: node.id, low, high,
      message: `Left subtree is fine. Check the right subtree with lower bound ${node.val}.`,
      why: `The left subtree passed, so now everything on the right must be larger than ${node.val}. The right subtree gets lower bound ${node.val}.` })
    return check(node.right, node.val, high)
  }

  const result = check(root, -Infinity, Infinity)
  frame({ phase: 'done', activeLine: 7, low: -Infinity, high: Infinity, result,
    message: `Result: ${result ? 'valid' : 'not valid'} binary search tree.`,
    why: result ? 'Every node passed its bounds check, so the tree is a valid BST.' : 'A node broke its bounds earlier, so the tree is not a valid BST.' })
  return { input: arr, result, frames, nodes, rootId: root.id }
}

export const code = [
  'FUNCTION isValidBST(root)',
  '  FUNCTION check(node, low, high)',
  '    IF node is empty THEN RETURN true',
  '    IF node.val ≤ low OR node.val ≥ high THEN RETURN false',
  '    IF check(node.left, low, node.val) is false THEN RETURN false',
  '    RETURN check(node.right, node.val, high)',
  '  RETURN check(root, -∞, +∞)',
]

export const python = `def is_valid_bst(root):
    def check(node, low, high):
        if not node:
            return True
        if node.val <= low or node.val >= high:
            return False
        if not check(node.left, low, node.val):
            return False
        return check(node.right, node.val, high)
    return check(root, float('-inf'), float('inf'))`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 9, 7: 10 }
