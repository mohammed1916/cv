// Iterative postorder with two stacks. Stack 1 drives a preorder-like walk that pushes left before
// right; stack 2 collects nodes in root, right, left order. Popping stack 2 reverses that into
// left, right, root.

export const phases = [
  { id: 'setup', label: 'Start stacks', description: 'Put the root on stack 1. Stack 2 starts empty and will collect nodes.' },
  { id: 'visit', label: 'Pop from stack 1', description: 'Pop the top node of stack 1. It is the next node in the walk.' },
  { id: 'record', label: 'Move to stack 2', description: 'Put the node on stack 2. Nodes on stack 2 end up in reverse of the postorder.' },
  { id: 'push_left', label: 'Push left child', description: 'Push the left child onto stack 1 if it exists.' },
  { id: 'push_right', label: 'Push right child', description: 'Push the right child onto stack 1 after the left one, so it is walked first.' },
  { id: 'unwind', label: 'Unwind stack 2', description: 'Pop stack 2 one node at a time. Reversing the collected order gives left, right, root.' },
  { id: 'done', label: 'Complete', description: 'Stack 2 is empty, so the result is in postorder.' },
]

// This view accepts up to 30 entries in level order (null marks a missing child) and values from
// -100 to 100. These are visual limits; the solver handles any tree the shared model can express.
const MAX_ENTRIES = 30
const MAX_ABS = 100

export function parseInput(input) {
  let values = input
  if (typeof input === 'string') {
    try {
      values = JSON.parse(input)
    } catch {
      throw new Error('Enter a JSON array in level order, using null for missing children.')
    }
  }
  if (!Array.isArray(values) || values.length > MAX_ENTRIES) throw new Error(`Use up to ${MAX_ENTRIES} entries in level order.`)
  if (!values.every(v => v === null || (Number.isInteger(v) && Math.abs(v) <= MAX_ABS))) throw new Error(`Entries must be integers from -${MAX_ABS} to ${MAX_ABS}, or null.`)
  if (values.length && values[0] === null) throw new Error('The first entry is the root, so it cannot be null.')
  const used = levelOrderUsed(values)
  if (values.some((v, index) => v !== null && !used.has(index))) throw new Error('Some entries have no parent node. Check the null placeholders.')
  return [...values]
}

// Which entries become nodes when each present node takes the next two entries as children.
function levelOrderUsed(values) {
  const used = new Set()
  if (!values.length || values[0] === null) return used
  used.add(0)
  const queue = [0]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    for (let side = 0; side < 2; side++) {
      if (next < values.length) {
        if (values[next] !== null) { used.add(next); queue.push(next) }
        next++
      }
    }
  }
  return used
}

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
  const stack1 = root ? [root] : []
  const stack2 = []
  const out = []
  // Each frame's `why` is written from that frame's own values (the node, its children, the output so far).
  // No frame compares two values: the checks are whether a child exists, so `compare` stays null.
  const snapshot = fields => frames.push({
    stack1: stack1.map(node => ({ id: node.id, val: node.val })),
    stack2: stack2.map(node => ({ id: node.id, val: node.val })),
    output: [...out], current: null, pushed: [], compare: null, ...fields,
  })

  snapshot({
    phase: 'setup', activeLine: 3,
    message: root ? `The root ${root.val} goes on stack 1.` : 'The tree is empty, so the traversal returns an empty list.',
    why: root
      ? `The root ${root.val} starts the walk on stack 1, and stack 2 starts empty to collect nodes.`
      : 'The tree is empty, so there is nothing to walk. Both stacks start empty.',
  })
  if (!root) {
    snapshot({ phase: 'done', activeLine: 12, message: 'Postorder traversal of an empty tree: [].', why: 'The root is empty, so the function returns [] right away. The loops never run.' })
    return { input: values, result: [], frames, root }
  }
  while (stack1.length) {
    const node = stack1.pop()
    snapshot({ phase: 'visit', activeLine: 5, current: node.id, message: `Pop ${node.val} from stack 1.`,
      why: `${node.val} is the top of stack 1, so it is the next node in the walk.` })
    stack2.push(node)
    snapshot({ phase: 'record', activeLine: 6, current: node.id, message: `Move ${node.val} to stack 2.`,
      why: `${node.val} goes to stack 2 now. Its children are handled after it, and stack 2 is reversed at the end, so ${node.val} will come after them.` })
    if (node.left) {
      stack1.push(node.left)
      snapshot({ phase: 'push_left', activeLine: 7, current: node.id, pushed: [node.left.id], message: `Push left child ${node.left.val} onto stack 1.`,
        why: `Left child ${node.left.val} goes on stack 1 first, so it is taken after the right child and ends up earlier in the answer.` })
    }
    if (node.right) {
      stack1.push(node.right)
      snapshot({ phase: 'push_right', activeLine: 8, current: node.id, pushed: [node.right.id], message: `Push right child ${node.right.val} onto stack 1.`,
        why: `Right child ${node.right.val} goes on top of stack 1, so it is popped next and reaches stack 2 before the left child.` })
    }
  }
  while (stack2.length) {
    const node = stack2.pop()
    out.push(node.val)
    snapshot({ phase: 'unwind', activeLine: 11, current: node.id, message: `Pop ${node.val} from stack 2 and append it. Output is now [${out.join(', ')}].`,
      why: `${node.val} is on top of stack 2, so it is the next value in postorder. The output is now [${out.join(', ')}].` })
  }
  snapshot({ phase: 'done', activeLine: 12, message: `Postorder traversal: [${out.join(', ')}].`,
    why: `Stack 2 is empty, so every node has been emitted. The loop stops here, and the answer is [${out.join(', ')}].` })
  return { input: values, result: [...out], frames, root }
}

export const code = [
  'FUNCTION postorderTraversal(root)',
  '  IF root is empty THEN RETURN []',
  '  stack1 ← [root]; stack2 ← empty',
  '  WHILE stack1 is not empty',
  '    node ← pop from stack1',
  '    push node onto stack2',
  '    IF node.left exists THEN push node.left onto stack1',
  '    IF node.right exists THEN push node.right onto stack1',
  '  result ← empty list',
  '  WHILE stack2 is not empty',
  '    APPEND pop(stack2).val TO result',
  '  RETURN result',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def postorder_traversal(root):
    if not root:
        return []
    stack1 = [root]
    stack2 = []
    while stack1:
        node = stack1.pop()
        stack2.append(node)
        if node.left:
            stack1.append(node.left)
        if node.right:
            stack1.append(node.right)
    result = []
    while stack2:
        result.append(stack2.pop().val)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 12, 5: 13, 6: 14, 7: 15, 8: 17, 9: 19, 10: 20, 11: 21, 12: 22 }
