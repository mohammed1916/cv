// Walk every node of root. At each node, ask whether the subtree starting there is identical to subRoot
// (same shape and same values). The first identical subtree answers true.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin the search at the root of the main tree.' },
  { id: 'check', label: 'Check node', description: 'Compare the subtree rooted at this node with subRoot.' },
  { id: 'match', label: 'Match', description: 'The subtree at this node is identical to subRoot.' },
  { id: 'mismatch', label: 'No match', description: 'This node does not match, so search both of its children.' },
  { id: 'empty', label: 'Empty spot', description: 'An empty spot cannot match a non-empty subRoot.' },
  { id: 'done', label: 'Result', description: 'Return whether any node matched.' },
]

// Official constraints: root has 1..2000 nodes, subRoot has 1..1000 nodes, and each value is in [-10^4, 10^4].
// Trees are given in level order, with null marking a missing child of a node that exists.
function buildTree(values, name, maxNodes) {
  if (!Array.isArray(values)) throw new Error(`"${name}" must be an array in level order.`)
  if (values.some(value => value !== null && (!Number.isInteger(value) || Math.abs(value) > 10000))) {
    throw new Error(`Values in "${name}" must be integers from -10000 to 10000, or null.`)
  }
  if (values.length === 0 || values[0] === null) {
    if (name === 'root') throw new Error('"root" must have at least one node.')
    throw new Error('"subRoot" must have at least one node.')
  }
  let nextId = 0
  const make = value => ({ id: nextId++, val: value, left: null, right: null })
  const root = make(values[0])
  const queue = [root]
  let index = 1
  for (let head = 0; head < queue.length && index < values.length; head++) {
    const node = queue[head]
    if (index < values.length && values[index] !== null) { node.left = make(values[index]); queue.push(node.left) }
    index++
    if (index < values.length && values[index] !== null) { node.right = make(values[index]); queue.push(node.right) }
    index++
  }
  if (nextId > maxNodes) throw new Error(`"${name}" has ${nextId} nodes; the limit is ${maxNodes}.`)
  return root
}

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with "root" and "sub" arrays in level order.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.root) || !Array.isArray(data.sub)) {
    throw new Error('Enter an object with "root" and "sub" arrays.')
  }
  return { root: buildTree(data.root, 'root', 2000), sub: buildTree(data.sub, 'subRoot', 1000) }
}

function isSameTree(p, q) {
  if (!p && !q) return true
  if (!p || !q) return false
  if (p.val !== q.val) return false
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right)
}

function explainMismatch(node, sub) {
  if (node.val !== sub.val) return `Node ${node.val} differs from subRoot's root ${sub.val}. No match here, so search the children.`
  return `Node ${node.val} has the same value as subRoot's root, but the shapes or child values differ. No match here, so search the children.`
}

export function buildTrace({ root, sub }) {
  const frames = []
  const visited = []
  const push = fields => frames.push({ checkId: null, matchId: null, result: null, visited: [...visited], why: null, compare: null, ...fields })

  function dfs(node) {
    if (!node) {
      push({ phase: 'empty', activeLine: 2,
        why: 'The recursion reached a missing child. An empty tree cannot match subRoot, which has nodes, so this branch backtracks and returns false.',
        message: 'Reached an empty spot. An empty tree cannot match subRoot, which has nodes, so return false.' })
      return false
    }
    visited.push(node.id)
    push({ phase: 'check', checkId: node.id, activeLine: 3,
      why: `We compare the whole subtree at ${node.val} with subRoot, not just its root value. Both must have the same shape and the same values at every position.`,
      compare: { left: { label: 'Node value', value: node.val }, right: { label: "subRoot's root", value: sub.val }, op: node.val === sub.val ? '=' : '≠', verdict: node.val === sub.val ? 'Same root value, so the full subtree is compared.' : 'Different root value, so this subtree cannot match.' },
      message: `Check the subtree rooted at ${node.val} against subRoot.` })
    if (isSameTree(node, sub)) {
      push({ phase: 'match', checkId: node.id, matchId: node.id, result: true, activeLine: 3,
        why: `The loop stops here because the subtree at ${node.val} is identical to subRoot in shape and values. The answer is true, so the search returns immediately.`,
        message: `The subtree at ${node.val} has the same shape and values as subRoot. Return true.` })
      return true
    }
    push({ phase: 'mismatch', checkId: node.id, result: false, activeLine: 4,
      why: `The subtree at ${node.val} is not identical to subRoot, so this node cannot be the answer. The search moves to its left child, then to its right child if the left gives no match.`,
      message: explainMismatch(node, sub) })
    return dfs(node.left) || dfs(node.right)
  }

  push({ phase: 'init', activeLine: 1,
    why: 'We repeat one check at every node of root: is the subtree starting here identical to subRoot? We stop as soon as one node matches, or after every node has been tried.',
    message: 'Start isSubtree(root, subRoot) at the root.' })
  const result = dfs(root)
  push({ phase: 'done', activeLine: result ? 3 : 4, result,
    why: result
      ? 'The search stopped at the first matching node, so the answer is true.'
      : 'The loop stops here because every node of root has been checked and none matched subRoot. The answer is false.',
    message: result ? 'A matching subtree exists. Result: true.' : 'No node has an identical subtree. Result: false.' })
  return { input: { root, sub }, result, frames }
}

export const code = [
  'FUNCTION isSubtree(root, subRoot)',
  '  IF root is empty THEN RETURN (subRoot is empty)',
  '  IF isSameTree(root, subRoot) THEN RETURN true',
  '  RETURN isSubtree(root.left, subRoot) OR isSubtree(root.right, subRoot)',
  'FUNCTION isSameTree(p, q)',
  '  IF p and q are both empty THEN RETURN true',
  '  IF exactly one of p, q is empty OR p.val != q.val THEN RETURN false',
  '  RETURN isSameTree(p.left, q.left) AND isSameTree(p.right, q.right)',
]

export const python = `def is_subtree(root, sub_root):
    if not root:
        return not sub_root
    if is_same_tree(root, sub_root):
        return True
    return (is_subtree(root.left, sub_root) or
            is_subtree(root.right, sub_root))

def is_same_tree(p, q):
    if not p and not q:
        return True
    if not p or not q or p.val != q.val:
        return False
    return (is_same_tree(p.left, q.left) and
            is_same_tree(p.right, q.right))`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 9, 6: 10, 7: 12, 8: 14 }
