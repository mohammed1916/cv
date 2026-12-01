// Inorder traversal of a binary search tree: consecutive inorder values are the closest candidates.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set prev to none and the best difference to infinity, then begin the inorder walk.' },
  { id: 'visit', label: 'Visit node', description: 'Reach the next node in inorder order. If a previous value exists, compare with it next.' },
  { id: 'compare', label: 'Compare', description: 'Take the difference between this value and the previous inorder value.' },
  { id: 'update', label: 'Update best', description: 'The difference is smaller than the best seen so far, so it becomes the new best.' },
  { id: 'advance', label: 'Advance', description: 'Remember this value as prev, so the next node can be compared with it.' },
  { id: 'done', label: 'Complete', description: 'Every node has been visited, so the best difference is the answer.' },
]

// Input: a tree in level order (LeetCode style: each null child is listed, missing children of nulls are not).
// Visual checks: at least two nodes, values in 0..100000, at most 10000 nodes (official bounds, not yet verified
// against the live page; see the notes), and an in-order sequence that never decreases (a binary search tree).
export function parseInput(text) {
  let levels
  try {
    levels = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the tree as a level-order JSON array, for example [4,2,6,1,3].')
  }
  if (!Array.isArray(levels) || levels.length === 0) throw new Error('The tree must be a non-empty array.')
  if (levels[0] === null) throw new Error('The root node cannot be null.')
  for (const value of levels) {
    if (value !== null && !(Number.isInteger(value) && value >= 0 && value <= 100000)) {
      throw new Error('Node values must be integers from 0 to 100000, or null for an absent child.')
    }
  }
  const root = buildTree(levels)
  const nodeCount = countNodes(root)
  if (nodeCount < 2) throw new Error('This tree needs at least two nodes.')
  if (nodeCount > 10000) throw new Error('This tree may have at most 10000 nodes.')
  const inorder = []
  collectInorder(root, inorder)
  for (let i = 1; i < inorder.length; i++) {
    if (inorder[i] < inorder[i - 1]) throw new Error('The values must form a binary search tree (in-order values never decrease).')
  }
  return { levels, root }
}

function buildTree(levels) {
  const make = value => (value === null ? null : { val: value, left: null, right: null })
  const root = make(levels[0])
  const queue = [root]
  let head = 0
  let next = 1
  while (head < queue.length && next < levels.length) {
    const node = queue[head++]
    node.left = make(levels[next++])
    if (node.left) queue.push(node.left)
    if (next < levels.length) {
      node.right = make(levels[next++])
      if (node.right) queue.push(node.right)
    }
  }
  return root
}

function countNodes(node) {
  return node === null ? 0 : 1 + countNodes(node.left) + countNodes(node.right)
}

function collectInorder(node, out) {
  if (node === null) return
  collectInorder(node.left, out)
  out.push(node.val)
  collectInorder(node.right, out)
}

export function buildTrace(parsed) {
  const { root } = parsed
  const frames = []
  const sequence = []
  let prev = null
  let best = null

  const push = fields => frames.push({
    root,
    sequence: [...sequence],
    prev,
    best,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, currentIndex: -1, why: 'Inorder order visits a binary search tree from smallest to largest, so the closest pair is always two neighbours in that walk. We start with no previous value and an infinite best.', message: 'Start the inorder walk. prev is none and the best difference is infinity.' })

  function inorder(node) {
    if (node === null) return
    inorder(node.left)
    const index = sequence.length
    push({ phase: 'visit', activeLine: 6, currentIndex: index, current: node.val, why: prev === null
      ? `The first node in order is ${node.val}. There is no previous value, so no difference can be taken yet.`
      : `Node ${node.val} is next in order. Its previous inorder value is ${prev}, so the gap between them is a candidate.`, message: prev === null
      ? `Visit ${node.val}: no previous value yet, so there is nothing to compare.`
      : `Visit ${node.val}: its previous inorder value is ${prev}.` })
    if (prev !== null) {
      const diff = node.val - prev
      const isNewBest = best === null || diff < best
      push({ phase: 'compare', activeLine: 7, currentIndex: index, current: node.val, diff,
        compare: { left: { label: 'Difference', value: diff }, right: { label: 'Best so far', value: best === null ? 'infinity' : best }, op: isNewBest ? '<' : '>=', verdict: isNewBest ? 'It is smaller, so it becomes the new best.' : 'It is not smaller, so the best stays.' },
        why: `The gap from ${prev} to ${node.val} is ${diff}. We keep only the smallest gap seen so far.`, message: `Difference ${node.val} - ${prev} = ${diff}.` })
      if (isNewBest) {
        best = diff
        push({ phase: 'update', activeLine: 7, currentIndex: index, current: node.val, diff, why: `${diff} beats the old best, so it replaces it. The best is now ${best}.`, message: `${diff} is the new best difference.` })
      }
    }
    sequence.push(node.val)
    prev = node.val
    push({ phase: 'advance', activeLine: 8, currentIndex: index, current: node.val, why: `Node ${node.val} is finished, so it becomes prev. The walk then goes into its right subtree, where the next value will be compared with it.`, message: `Remember ${node.val} as prev.` })
    inorder(node.right)
  }

  inorder(root)
  const result = best
  push({ phase: 'done', activeLine: 11, currentIndex: -1, why: `The walk stops here because every node has been visited in order and the recursion has returned to the root. The smallest gap found is ${result}.`, message: `Done. Minimum absolute difference: ${result}.` })
  return { input: parsed.levels, result, frames, root }
}

export const code = [
  'FUNCTION minimumDifference(root)',
  '  prev ← none;  best ← infinity',
  '  FUNCTION inorder(node)',
  '    IF node is none THEN RETURN',
  '    inorder(node.left)',
  '    IF prev is not none THEN',
  '      best ← min(best, node.val − prev)',
  '    prev ← node.val',
  '    inorder(node.right)',
  '  inorder(root)',
  '  RETURN best',
]

export const python = `def get_minimum_difference(root):
    prev = None
    best = float('inf')
    def inorder(node):
        nonlocal prev, best
        if node is None:
            return
        inorder(node.left)
        if prev is not None:
            best = min(best, node.val - prev)
        prev = node.val
        inorder(node.right)
    inorder(root)
    return best`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13, 11: 14 }
