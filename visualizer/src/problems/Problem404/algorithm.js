// Sum of Left Leaves: depth-first walk that remembers whether each node is a left child.
// Node positions are identified by a path string: '' is the root, 'L' a left child, 'R' a right child.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the running total to 0 and start the walk at the root, which is not a left child.' },
  { id: 'visit', label: 'Visit node', description: 'A non-empty node is entered with a flag saying whether it is a left child.' },
  { id: 'empty', label: 'Empty', description: 'An empty child is reached, so return without adding anything.' },
  { id: 'add_leaf', label: 'Add left leaf', description: 'The node is a leaf and a left child, so its value joins the total.' },
  { id: 'skip_leaf', label: 'Skip leaf', description: 'The node is a leaf but a right child (or the root), so it does not count.' },
  { id: 'descend', label: 'Descend', description: 'The node has children; walk the left child first (marked as left), then the right.' },
  { id: 'done', label: 'Complete', description: 'Every node has been visited, so return the total.' },
]

const MAX_NODES = 1000
const MIN_VAL = -1000
const MAX_VAL = 1000

// Official constraints: 1 <= nodes <= 1000 and -1000 <= Node.val <= 1000
// (verified against local-reference/leetcode/raw). Input is a nested JSON object
// {"val": n, "left": {...}, "right": {...}} with missing or null children allowed.
export function parseInput(text) {
  let root
  try { root = JSON.parse(String(text ?? '')) } catch { throw new Error('The tree must be a JSON object with val, left and right.') }
  if (root === null || typeof root !== 'object' || Array.isArray(root)) throw new Error('The tree must be a JSON object with a root node.')
  let count = 0
  const stack = [root]
  while (stack.length > 0) {
    const node = stack.pop()
    count++
    if (count > MAX_NODES) throw new Error('The tree may contain at most 1000 nodes.')
    if (!Number.isInteger(node.val) || node.val < MIN_VAL || node.val > MAX_VAL) throw new Error('Each node value must be an integer from -1000 to 1000.')
    for (const child of [node.left, node.right]) {
      if (child === undefined || child === null) continue
      if (typeof child !== 'object' || Array.isArray(child)) throw new Error('Children must be objects or null.')
      stack.push(child)
    }
  }
  return root
}

function normalise(node) {
  return { val: node.val, left: node.left ? normalise(node.left) : null, right: node.right ? normalise(node.right) : null }
}

export function buildTrace(input) {
  const root = normalise(input)
  const frames = []
  let total = 0
  const addedLeaves = []
  const visited = []
  const snap = fields => frames.push({
    ...fields,
    total,
    leftLeaves: [...addedLeaves],
    visited: [...visited],
  })

  snap({ phase: 'init', path: null, val: null, isLeft: false, activeLine: 2,
    why: 'We do this step and repeat it until every node has been visited. Each visit asks one question: is this node a leaf that sits on a left branch? The total starts at 0 and the root is not a left child.', message: 'Start with total 0 at the root (not a left child).' })

  function visit(node, isLeft, path) {
    if (node === null) {
      snap({ phase: 'empty', path, val: null, isLeft, activeLine: 4,
      why: `The ${path === '' ? 'root' : path} child is missing, so there is no value to add. The walk returns here and the total stays at ${total}.`, message: `Empty ${path === '' ? 'root' : path} child: return.` })
      return
    }
    visited.push(path)
    snap({ phase: 'visit', path, val: node.val, isLeft, activeLine: 4,
      why: `Node ${node.val} exists at ${path === '' ? 'the root' : path}. ${isLeft ? 'It was reached as a left child, so it may count if it is a leaf.' : 'It is not a left child, so it cannot count, even if it is a leaf.'}`,
      message: `Visit ${path === '' ? 'root' : path} (value ${node.val}), ${isLeft ? 'a left child' : 'not a left child'}.` })
    const isLeaf = node.left === null && node.right === null
    if (isLeaf) {
      if (isLeft) {
        total += node.val
        addedLeaves.push(path)
        snap({ phase: 'add_leaf', path, val: node.val, isLeft, activeLine: 6,
          why: `The node has no children, so it is a leaf, and it is a left child. Its value ${node.val} is added, so the total becomes ${total}. The loop stops descending along this branch here.`,
          message: `Left leaf ${node.val}: total becomes ${total}.` })
      } else {
        snap({ phase: 'skip_leaf', path, val: node.val, isLeft, activeLine: 6,
          why: `The node is a leaf, but it is not a left child. The check for a left leaf fails, so the value ${node.val} is not added and the branch stops here.`,
          message: `Leaf ${node.val} is not a left child: it adds nothing.` })
      }
      return
    }
    snap({ phase: 'descend', path, val: node.val, isLeft, activeLine: 8,
      why: `Node ${node.val} has at least one child, so it is not a leaf and cannot count itself. We walk the left child first, marking it as a left child.`, message: `${node.val} has children: walk the left child first.` })
    visit(node.left, true, `${path}L`)
    snap({ phase: 'descend', path, val: node.val, isLeft, activeLine: 9,
      why: `The left branch under ${node.val} is finished. Now the right child is walked, marked as not a left child, so leaves beneath it on that side cannot count directly.`, message: `Now walk the right child of ${node.val}.` })
    visit(node.right, false, `${path}R`)
  }

  visit(root, false, '')
  snap({ phase: 'done', path: null, val: null, isLeft: false, activeLine: 11,
    why: `The loop stops here because the walk has returned from the root, so every node has been visited. The total of left leaves is ${total}.`, message: `Done. Sum of left leaves = ${total}.` })
  return { input: root, result: total, frames }
}

export const code = [
  'FUNCTION sumOfLeftLeaves(root)',
  '  total ← 0',
  '  FUNCTION visit(node, isLeft)',
  '    IF node is empty THEN RETURN',
  '    IF node is a leaf THEN',
  '      IF isLeft THEN total ← total + node.val',
  '    ELSE',
  '      visit(node.left, true)',
  '      visit(node.right, false)',
  '  visit(root, false)',
  '  RETURN total',
]

export const python = `def sum_of_left_leaves(root):
    total = 0
    def visit(node, is_left):
        nonlocal total
        if node is None:
            return
        if node.left is None and node.right is None:
            if is_left:
                total += node.val
        else:
            visit(node.left, True)
            visit(node.right, False)
    visit(root, False)
    return total`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 10, 8: 11, 9: 12, 10: 13, 11: 14 }
