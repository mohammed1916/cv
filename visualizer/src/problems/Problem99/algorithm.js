// Iterative in-order traversal of the tree. In a valid BST the in-order values strictly increase.
// Exactly two values were swapped by mistake, so the first and second places where prev > node
// identify the two nodes; swapping their values restores the order. The tree shape never changes.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set up an empty stack and no previous node, first violation or second violation yet.' },
  { id: 'inorder', label: 'In-order walk', description: 'Go left as far as possible, pushing nodes; pop the next node to visit it in in-order sequence.' },
  { id: 'compare', label: 'Compare', description: 'The previous in-order node should be smaller than the current one. Check whether it is not.' },
  { id: 'violation', label: 'Mark violation', description: 'Record the first out-of-order node as first, and the latest out-of-order node as second.' },
  { id: 'swap', label: 'Swap values', description: 'Exchange the values of first and second. The shape of the tree is unchanged.' },
  { id: 'done', label: 'Complete', description: 'The in-order values are sorted again, so the tree is a valid BST.' },
]

const INT_MIN = -(2 ** 31)
const INT_MAX = 2 ** 31 - 1
// Visual limit (labelled): at most 31 array entries so each frame's snapshot stays readable.
const VISUAL_LIMIT = 31

// Builds nodes from a LeetCode-style level-order array; a node's id is its array index.
export function buildTree(arr) {
  const make = index => ({ id: index, val: arr[index], left: null, right: null })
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

function inorderIds(root) {
  const out = []
  const walk = node => { if (!node) return; walk(node.left); out.push(node); walk(node.right) }
  walk(root)
  return out
}

export function parseInput(text) {
  let arr
  try {
    arr = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use a JSON array in level order, for example [1,3,null,null,2].')
  }
  if (!Array.isArray(arr)) throw new Error('The input must be a JSON array.')
  if (arr.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} array entries.`)
  if (arr.length === 0 || arr[0] == null) throw new Error('The first entry must be the root value.')
  const values = arr.filter(value => value != null)
  if (values.length < 2) throw new Error('The tree needs at least two nodes, because two of them are swapped.')
  for (const value of values) {
    if (!Number.isInteger(value) || value < INT_MIN || value > INT_MAX) throw new Error('Node values must be integers from -2^31 to 2^31 - 1.')
  }
  if (new Set(values).size !== values.length) throw new Error('Node values must be distinct in a binary search tree.')
  const { root, used } = buildTree(arr)
  if (arr.slice(used).some(value => value != null)) throw new Error('The array has values after the tree is already complete.')
  const ordered = inorderIds(root).map(node => node.val)
  if (ordered.every((value, index) => index === 0 || ordered[index - 1] < value)) {
    throw new Error('The in-order values are already sorted, so no two values were swapped.')
  }
  return arr
}

// Static layout for drawing: in-order position gives x, depth gives y.
function layout(root) {
  const nodes = []
  const walk = (node, depth) => {
    if (!node) return
    walk(node.left, depth + 1)
    nodes.push({ id: node.id, depth, left: node.left?.id ?? null, right: node.right?.id ?? null })
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  nodes.forEach((node, index) => { node.x = index + 1; node.y = node.depth })
  return nodes
}

export function buildTrace(arr) {
  const { root } = buildTree(arr)
  const nodes = layout(root)
  const vals = arr.slice()
  const frames = []
  const visited = []
  let first = null
  let second = null
  let prev = null
  const stack = []

  const frame = fields => frames.push({
    activeLine: 1, currentId: null, prevId: prev?.id ?? null, firstId: first?.id ?? null, secondId: second?.id ?? null,
    stackIds: stack.map(node => node.id), visitedIds: [...visited], vals: vals.slice(), swapped: false, message: '',
    why: '', compare: null,
    ...fields,
  })

  frame({ phase: 'init', activeLine: 3, message: 'Start the in-order walk with an empty stack. No previous node and no violation yet.',
    why: 'The walk needs an empty stack and no previous node before it visits anything.' })

  let node = root
  while (stack.length || node) {
    while (node) {
      stack.push(node)
      frame({ phase: 'inorder', activeLine: 6, currentId: node.id,
        message: `Go left from ${node.val}: push it onto the stack.`,
        why: `${node.val} waits on the stack: its smaller values lie to the left, so the walk goes left first.` })
      node = node.left
    }
    node = stack.pop()
    frame({ phase: 'inorder', activeLine: 7, currentId: node.id,
      message: `Pop ${node.val}: this is the next value in in-order sequence.`,
      why: `${node.val} is the smallest value not yet visited, so popping it gives the next value in ascending order.` })

    if (prev && prev.val > node.val) {
      frame({ phase: 'compare', activeLine: 8, currentId: node.id,
        message: `${prev.val} comes before ${node.val} but is larger: an out-of-order pair.`,
        why: 'A sorted walk must increase, so a previous value larger than this one is a violation.',
        compare: { left: { label: 'Previous value', value: prev.val }, right: { label: 'Current value', value: node.val }, op: '>', verdict: 'Out of order.' } })
      if (first === null) {
        first = prev
        frame({ phase: 'violation', activeLine: 9, currentId: node.id,
          message: `First violation: mark ${prev.val} as first.`,
          why: 'The first out-of-order node is the earlier of the two swapped values.' })
      }
      second = node
      frame({ phase: 'violation', activeLine: 10, currentId: node.id,
        message: `Mark ${node.val} as second (the latest out-of-order node).`,
        why: 'The latest out-of-order node is the second swapped value, so it is recorded as second.' })
    } else {
      frame({ phase: 'compare', activeLine: 8, currentId: node.id,
        message: prev ? `${prev.val} < ${node.val}: in order.` : `${node.val} is the first value in in-order sequence.`,
        why: prev ? 'The previous value is smaller, so this pair is in order.' : 'The first visited value has no earlier neighbour to compare with.',
        compare: prev ? { left: { label: 'Previous value', value: prev.val }, right: { label: 'Current value', value: node.val }, op: '<', verdict: 'In order.' } : null })
    }

    visited.push(node.id)
    prev = node
    node = node.right
  }

  if (first === null || second === null) throw new Error('No out-of-order pair was found, so there is nothing to swap.')
  const swapFirst = vals[first.id]
  vals[first.id] = vals[second.id]
  vals[second.id] = swapFirst
  frame({ phase: 'swap', activeLine: 12, currentId: null, prevId: null, firstId: first.id, secondId: second.id, swapped: true,
    message: `Swap the values of ${first.val} and ${second.val}. Shape unchanged.`,
    why: `${first.val} and ${second.val} sit in each other's sorted places, so swapping them restores ascending order without changing the shape.` })
  frame({ phase: 'done', activeLine: 13, currentId: null, prevId: null, firstId: first.id, secondId: second.id, swapped: true,
    message: 'Done: the in-order values are sorted, so the tree is a valid BST again.',
    why: 'With the two values swapped back, every in-order step increases, so the tree is valid again.' })

  return { input: arr, result: vals, frames, nodes, rootId: root.id }
}

export const code = [
  'FUNCTION recoverTree(root)',
  '  stack ← empty list, prev ← null',
  '  first ← null, second ← null, node ← root',
  '  WHILE stack is not empty OR node is not null',
  '    WHILE node is not null',
  '      push node onto stack, then node ← node.left',
  '    node ← pop from stack',
  '    IF prev is not null AND prev.val > node.val THEN',
  '      IF first is null THEN first ← prev',
  '      second ← node',
  '    prev ← node, node ← node.right',
  '  swap the values of first and second',
  '  RETURN root',
]

export const python = `def recover_tree(root):
    stack, prev = [], None
    first = second = None
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if prev and prev.val > node.val:
            if first is None:
                first = prev
            second = node
        prev = node
        node = node.right
    first.val, second.val = second.val, first.val
    return root`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 11, 10: 13, 11: 14, 12: 16, 13: 17 }
