// Iterative preorder: an explicit stack replaces recursion. Pop a node, record it, then push its
// right child before its left child so the left subtree is handled first.

export const phases = [
  { id: 'setup', label: 'Start stack', description: 'Put the root on an explicit stack instead of using recursion.' },
  { id: 'visit', label: 'Pop and record', description: 'Pop the top node and record its value before anything below it.' },
  { id: 'push_right', label: 'Push right child', description: 'Push the right child first, so the left child sits on top and is visited next.' },
  { id: 'push_left', label: 'Push left child', description: 'Push the left child last, so it is the next node popped.' },
  { id: 'done', label: 'Complete', description: 'The stack is empty, so every node has been recorded in preorder.' },
]

// This view accepts up to 31 entries in level order (null marks a missing child) and values from
// -99 to 99. These are visual limits; the solver handles any tree the shared model can express.
const MAX_ENTRIES = 31
const MAX_ABS = 99

export function parseInput(input) {
  let values = input
  if (typeof input === 'string') {
    try {
      values = JSON.parse(input)
    } catch {
      throw new Error('Enter a JSON array in level order, using null for missing children.')
    }
  }
  if (!Array.isArray(values) || values.length > MAX_ENTRIES) throw new Error(`Enter a JSON array of up to ${MAX_ENTRIES} entries in level order, using null for missing children.`)
  if (!values.every(v => v === null || (Number.isInteger(v) && Math.abs(v) <= MAX_ABS))) throw new Error(`Entries must be integers from -${MAX_ABS} to ${MAX_ABS}, or null.`)
  if (values.length && values[0] === null) throw new Error('The first entry is the root, so it cannot be null.')
  return [...values]
}

// Level-order array to nodes. A null entry means that position has no node.
export function buildTree(values) {
  if (!values.length || values[0] === null) return null
  let nextId = 0
  const make = val => ({ id: nextId++, val, left: null, right: null })
  const root = make(values[0])
  const queue = [root]
  let i = 1
  while (queue.length && i < values.length) {
    const node = queue.shift()
    if (values[i] !== null) { node.left = make(values[i]); queue.push(node.left) }
    i += 1
    if (i < values.length && values[i] !== null) { node.right = make(values[i]); queue.push(node.right) }
    i += 1
  }
  return root
}

export function buildTrace(values) {
  const root = buildTree(values)
  const frames = []
  const out = []
  const outIds = []
  const stack = root ? [root] : []
  const WHY = {
    setup: 'A preorder walk starts from the root, which goes on the stack first.',
    visit: 'Popping the top node records it, since preorder reports a node before its children.',
    push_right: 'The right child goes under the left child, so the left subtree is handled first.',
    push_left: 'The left child is pushed last, so it is the next node popped.',
    done: 'The stack is empty, so every node has been recorded in preorder.',
  }
  const frame = fields => frames.push({
    stack: stack.map(node => ({ id: node.id, val: node.val })),
    output: [...out], outputIds: [...outIds], current: null, pushed: [],
    why: WHY[fields.phase], compare: null, ...fields,
  })
  const sizeCompare = () => ({ left: { label: 'stack size after push', value: stack.length }, right: { label: 'stack size before push', value: stack.length - 1 }, op: '>', verdict: 'One larger, so the new child waits on top of the stack.' })

  frame({ phase: 'setup', activeLine: 4, message: root ? `The root ${root.val} goes on the stack.` : 'The tree is empty, so the traversal returns an empty list.' })
  if (!root) {
    frame({ phase: 'done', activeLine: 10, message: 'Preorder traversal of an empty tree: [].' })
    return { input: values, result: [], frames, root }
  }
  while (stack.length) {
    const node = stack.pop()
    out.push(node.val)
    outIds.push(node.id)
    frame({ phase: 'visit', activeLine: 7, current: node.id, message: `Pop ${node.val} and record it. Output is now [${out.join(', ')}].` })
    if (node.right) {
      stack.push(node.right)
      frame({ phase: 'push_right', activeLine: 8, current: node.id, pushed: [node.right.id], compare: sizeCompare(),
        message: `Push right child ${node.right.val}.` })
    }
    if (node.left) {
      stack.push(node.left)
      frame({ phase: 'push_left', activeLine: 9, current: node.id, pushed: [node.left.id], compare: sizeCompare(),
        message: `Push left child ${node.left.val}, so it is popped next.` })
    }
  }
  frame({ phase: 'done', activeLine: 10, message: `Preorder traversal: [${out.join(', ')}].` })
  return { input: values, result: [...out], frames, root }
}

export const code = [
  'FUNCTION preorderTraversal(root)',
  '  IF root is empty THEN RETURN []',
  '  result ← empty list',
  '  stack ← [root]',
  '  WHILE stack is not empty',
  '    node ← pop from stack',
  '    APPEND node.val TO result',
  '    IF node.right exists THEN push node.right',
  '    IF node.left exists THEN push node.left',
  '  RETURN result',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def preorder_traversal(root):
    if not root:
        return []
    result = []
    stack = [root]
    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 11, 5: 12, 6: 13, 7: 14, 8: 15, 9: 17, 10: 19 }
