// Boundary of a binary tree: the root, then the left boundary top-down (internal nodes only),
// then every leaf left to right (the root is not repeated), then the right boundary bottom-up (internal nodes only).

export const phases = [
  { id: 'init', label: 'Start', description: 'Explain the three parts: left boundary, leaves, and right boundary.' },
  { id: 'root', label: 'Root', description: 'The root is always the first boundary value.' },
  { id: 'left_boundary', label: 'Left boundary', description: 'Walk down from the root\'s left child, preferring left children, and keep the internal nodes. Leaves are collected later.' },
  { id: 'leaves', label: 'Leaves', description: 'Walk the whole tree left to right and append every leaf, except the root.' },
  { id: 'right_boundary', label: 'Right boundary', description: 'Walk down from the root\'s right child, preferring right children, and collect the internal nodes top-down.' },
  { id: 'reverse', label: 'Reverse right', description: 'The right boundary must come out bottom-up, so reverse the collected list.' },
  { id: 'done', label: 'Complete', description: 'Return the root, the left boundary, the leaves, and the reversed right boundary.' },
]

// Visual limit: the tree view draws up to 40 nodes (the old view limit, kept as a labelled visual limit).
// The official node range and value range are NOT verified against local-reference (statement absent).
export const VISUAL_LIMIT = 40

// Accepts LeetCode level-order text: "1,null,2,3,4" or "[1,null,2,3,4]". Returns the level-order array.
export function parseInput(text) {
  const tokens = String(text ?? '').split(/[,\s[\]]+/).filter(token => token !== '')
  if (tokens.length === 0) throw new Error('Enter a level-order tree, e.g. 1,null,2,3,4')
  const values = tokens.map(token => {
    if (token === 'null' || token === 'n' || token === '#') return null
    const value = Number(token)
    if (!Number.isInteger(value)) throw new Error(`"${token}" is not an integer or null`)
    return value
  })
  if (values[0] === null) throw new Error('The root cannot be null')
  if (values.length > VISUAL_LIMIT) throw new Error(`Visual limit: this view keeps the tree to ${VISUAL_LIMIT} entries or fewer`)
  return values
}

export function buildTree(values) {
  let nextId = 0
  const make = val => ({ id: nextId++, val, left: null, right: null })
  const root = make(values[0])
  const queue = [root]
  let i = 1
  while (queue.length > 0 && i < values.length) {
    const node = queue.shift()
    if (i < values.length) {
      const lv = values[i++]
      if (lv !== null) {
        node.left = make(lv)
        queue.push(node.left)
      }
    }
    if (i < values.length) {
      const rv = values[i++]
      if (rv !== null) {
        node.right = make(rv)
        queue.push(node.right)
      }
    }
  }
  return root
}

// Positions for the scene: in-order column and depth, so subtrees do not overlap.
export function layoutTree(values) {
  const nodes = []
  let column = 0
  const walk = (node, depth) => {
    if (!node) return
    walk(node.left, depth + 1)
    nodes.push({ id: node.id, val: node.val, depth, col: column++, leftId: node.left?.id ?? null, rightId: node.right?.id ?? null })
    walk(node.right, depth + 1)
  }
  walk(buildTree(values), 0)
  const maxDepth = nodes.reduce((max, node) => Math.max(max, node.depth), 0)
  nodes.forEach(node => {
    node.x = (node.col + 1) / (nodes.length + 1)
    node.y = maxDepth === 0 ? 0.5 : node.depth / maxDepth
  })
  return nodes
}

export function buildTrace(values) {
  const frames = []
  const root = buildTree(values)
  const boundary = []
  const marks = {}
  let rightList = null
  let reversedList = null
  const isLeaf = node => !node.left && !node.right
  const push = fields => frames.push({
    boundary: [...boundary], marks: { ...marks }, cursor: null,
    rightList: rightList ? [...rightList] : null, reversedList: reversedList ? [...reversedList] : null,
    result: null, ...fields,
  })

  push({ phase: 'init', activeLine: 2,
    why: 'We do this step and repeat it until the walk runs out of boundary nodes: the boundary is built in three passes, the left edge, the leaves, and the right edge read bottom-up. Nothing is collected yet.',
    message: 'Boundary = root, then the left boundary, then the leaves left to right, then the right boundary bottom-up.' })

  boundary.push(root.val)
  marks[root.id] = 'root'
  push({ phase: 'root', activeLine: 3, cursor: root.id,
    why: `The root ${root.val} is always the first boundary value, so it is appended before any walk starts. It is not repeated later as a leaf.`,
    message: `Start with the root ${root.val}.` })

  let node = root.left
  if (!node) {
    push({ phase: 'left_boundary', activeLine: 6,
      why: 'The root has no left child, so the test for a left node is false and the left boundary is empty.',
      message: 'No left child, so the left boundary is empty.' })
  }
  while (node && !isLeaf(node)) {
    boundary.push(node.val)
    marks[node.id] = 'left'
    push({ phase: 'left_boundary', activeLine: 7, cursor: node.id,
      why: `Node ${node.val} has a child, so it is an internal node on the left edge and is appended. The next node is its left child if it has one, otherwise its right child.`,
      compare: { left: { label: 'Children of node', value: (node.left ? 1 : 0) + (node.right ? 1 : 0) }, right: { label: 'Leaf threshold', value: 0 }, op: '>', verdict: 'It has a child, so it is not a leaf and stays on the left edge.' },
      message: `Left boundary: append ${node.val}. Prefer the left child.` })
    node = node.left || node.right
  }
  if (node && isLeaf(node)) {
    push({ phase: 'left_boundary', activeLine: 6, cursor: node.id,
      why: `The loop stops here because node ${node.val} is a leaf, which fails the not-a-leaf test. Leaves are not added on the left pass; the leaf pass collects them in order.`,
      message: `Node ${node.val} is a leaf, so it stops the left boundary. It is collected in the leaf pass.` })
  }

  const collectLeaves = current => {
    if (!current) return
    if (isLeaf(current) && current !== root) {
      boundary.push(current.val)
      marks[current.id] = 'leaf'
      push({ phase: 'leaves', activeLine: 11, cursor: current.id,
        why: `Node ${current.val} has no children, so it is a leaf. The leaf pass reaches it in left-to-right order and appends it.`,
        message: `Leaf ${current.val} appended, left to right.` })
      return
    }
    collectLeaves(current.left)
    collectLeaves(current.right)
  }
  push({ phase: 'leaves', activeLine: 14,
    why: 'Every leaf in the tree belongs to the boundary, so a full left-to-right walk checks each node. Internal nodes are skipped here because they were handled on an edge.',
    message: 'Walk the whole tree left to right and append every leaf, except the root.' })
  collectLeaves(root.left)
  collectLeaves(root.right)

  const right = []
  rightList = right
  node = root.right
  if (!node) {
    push({ phase: 'right_boundary', activeLine: 17,
      why: 'The root has no right child, so the right edge is empty and nothing is collected from it.',
      message: 'No right child, so the right boundary is empty.' })
  }
  while (node && !isLeaf(node)) {
    right.push(node.val)
    marks[node.id] = 'right'
    push({ phase: 'right_boundary', activeLine: 19, cursor: node.id,
      why: `Node ${node.val} is internal, so it is collected on the right edge. It is stored top-down and reversed later so the output reads bottom-up.`,
      message: `Right boundary (collected top-down): ${node.val}. Prefer the right child.` })
    node = node.right || node.left
  }
  if (node && isLeaf(node)) {
    push({ phase: 'right_boundary', activeLine: 18, cursor: node.id,
      why: `The loop stops here because node ${node.val} is a leaf, so the not-a-leaf test fails. It was already collected in the leaf pass, so it is not added again.`,
      message: `Node ${node.val} is a leaf, so it stops the right boundary. It was already collected as a leaf.` })
  }

  const reversed = [...right].reverse()
  reversedList = reversed
  push({ phase: 'reverse', activeLine: 21,
    why: right.length
      ? `The right edge was collected top-down, but the answer needs it bottom-up. Reversing [${right.join(', ')}] gives [${reversed.join(', ')}].`
      : 'The right edge is empty, so reversing it changes nothing.',
    message: right.length
      ? `Reverse the right boundary: [${right.join(', ')}] becomes [${reversed.join(', ')}].`
      : 'Nothing to reverse, because the right boundary is empty.' })

  const result = [...boundary, ...reversed]
  push({ phase: 'done', activeLine: 21,
    why: `The walk stops here because the left edge, the leaves, and the right edge have all been processed. Joining the boundary and the reversed right edge gives [${result.join(', ')}].`,
    message: `Done. The boundary is [${result.join(', ')}].`, result })
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION boundaryOfBinaryTree(root)',
  '  IF root is empty THEN RETURN []',
  '  boundary ← [root.value]',
  '  FUNCTION isLeaf(n): n has no left and no right child',
  '  node ← root.left',
  '  WHILE node is not empty AND node is not a leaf',
  '    APPEND node.value TO boundary',
  '    node ← node.left if present, otherwise node.right',
  '  FUNCTION collectLeaves(n)',
  '    IF n is empty THEN RETURN',
  '    IF n is a leaf AND n is not root THEN APPEND n.value TO boundary AND RETURN',
  '    collectLeaves(n.left)',
  '    collectLeaves(n.right)',
  '  collectLeaves(root.left)',
  '  collectLeaves(root.right)',
  '  right ← empty list',
  '  node ← root.right',
  '  WHILE node is not empty AND node is not a leaf',
  '    APPEND node.value TO right',
  '    node ← node.right if present, otherwise node.left',
  '  RETURN boundary followed by right in reverse order',
]

export const python = `class Solution:
    def boundaryOfBinaryTree(self, root):
        if not root:
            return []
        boundary = [root.val]
        def is_leaf(n):
            return not n.left and not n.right
        node = root.left
        while node and not is_leaf(node):
            boundary.append(node.val)
            node = node.left or node.right
        def leaves(n):
            if not n:
                return
            if is_leaf(n) and n is not root:
                boundary.append(n.val)
                return
            leaves(n.left)
            leaves(n.right)
        leaves(root.left)
        leaves(root.right)
        right = []
        node = root.right
        while node and not is_leaf(node):
            right.append(node.val)
            node = node.right or node.left
        return boundary + right[::-1]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13, 11: 15, 12: 18, 13: 19, 14: 20, 15: 21, 16: 22, 17: 23, 18: 24, 19: 25, 20: 26, 21: 27 }
