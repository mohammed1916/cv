// BST iterator: keep the pending left spine on a stack. next() pops the smallest pending node,
// then pushes the left spine of that node's right child. Inputs are level-order arrays
// (null marks a missing child), which is the authored input format of this visualizer.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty stack, then push the root and its left spine.' },
  { id: 'descend', label: 'Push left spine', description: 'Push the current node, then follow its left child until none remains.' },
  { id: 'next', label: 'next()', description: 'Pop the top node: it is the next value in sorted order.' },
  { id: 'right', label: 'Right subtree', description: 'The popped node has a right child, so its left spine is pushed next.' },
  { id: 'done', label: 'Exhausted', description: 'The stack is empty, so hasNext() is false and the traversal is complete.' },
]

// Structural checks for the level-order array and BST validity. Official bounds (verified against
// the local statement archive): 1 <= node count <= 10^5 and 0 <= Node.val <= 10^6.
export function parseInput(text) {
  let levels
  try {
    levels = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON level-order array.')
  }
  if (!Array.isArray(levels)) throw new Error('Enter a JSON level-order array.')
  if (levels.length === 0 || levels[0] == null) throw new Error('The tree needs a root value.')
  let count = 0
  levels.forEach((value, index) => {
    if (value == null) return
    if (!Number.isInteger(value) || value < 0 || value > 1000000) {
      throw new Error(`Node value at index ${index} must be an integer from 0 to 1000000.`)
    }
    if (index > 0 && levels[(index - 1) >> 1] == null) {
      throw new Error(`Index ${index} has a value but its parent is missing.`)
    }
    count += 1
  })
  if (count > 100000) throw new Error('The tree may have at most 100000 nodes.')
  const values = inorderIndices(levels).map(index => levels[index])
  for (let i = 1; i < values.length; i++) {
    if (values[i] <= values[i - 1]) throw new Error('The values must form a binary search tree with distinct keys.')
  }
  return levels
}

// Builds node objects keyed by their array index so frames can name nodes without shared references.
export function buildTree(levels) {
  const nodes = levels.map((value, index) => (value == null ? null : { id: index, val: value, left: null, right: null }))
  nodes.forEach((node, index) => {
    if (!node) return
    const left = 2 * index + 1
    const right = 2 * index + 2
    if (left < nodes.length && nodes[left]) node.left = nodes[left]
    if (right < nodes.length && nodes[right]) node.right = nodes[right]
  })
  return nodes[0]
}

function inorderIndices(levels, index = 0, out = []) {
  if (index >= levels.length || levels[index] == null) return out
  inorderIndices(levels, 2 * index + 1, out)
  out.push(index)
  inorderIndices(levels, 2 * index + 2, out)
  return out
}

export function buildTrace(levels) {
  const frames = []
  const stack = []
  const visited = []
  const snapshot = (fields) => frames.push({
    why: null,
    compare: null,
    ...fields,
    stack: stack.map(node => ({ id: node.id, val: node.val })),
    visited: [...visited],
  })

  const pushLeft = (start) => {
    for (let node = start; node; node = node.left) {
      stack.push(node)
      snapshot({ phase: 'descend', activeLine: 7, current: node.id, popped: null,
        why: 'Pushing the left spine stacks the nodes that are smaller than their ancestors, so the smallest one ends up on top.', message: `Push ${node.val}, then move to its left child.` })
    }
  }

  const root = buildTree(levels)
  snapshot({ phase: 'init', activeLine: 3, current: null, popped: null,
    why: 'We pop the next smallest node and repeat until the stack is empty. First, the iterator starts with an empty stack, and the root and its left spine are pushed to reach the smallest value first.', message: 'Create an empty stack, then push the root and its left spine.' })
  pushLeft(root)

  while (stack.length > 0) {
    const top = stack.pop()
    snapshot({ phase: 'next', activeLine: 10, current: null, popped: top.id,
      why: 'The top of the stack is the smallest value not yet returned, so popping it gives the next value in sorted order.', message: `next() pops ${top.val}, the smallest value not yet returned.` })
    if (top.right) {
      snapshot({ phase: 'right', activeLine: 11, current: top.right.id, popped: top.id,
        why: 'The right subtree holds only values larger than the popped node, so its left spine is pushed before the next pop.', message: `${top.val} has right child ${top.right.val}; push that subtree's left spine.` })
      pushLeft(top.right)
    }
    visited.push(top.val)
    snapshot({ phase: 'next', activeLine: 13, current: null, popped: top.id,
      why: 'The popped node is returned, and its value is added to the sequence in sorted order.', message: `Return ${top.val}.` })
  }

  snapshot({ phase: 'done', activeLine: 15, current: null, popped: null,
    why: 'The loop stops here because the stack is empty: no pending node remains, so hasNext() returns false and the sequence is complete.', message: `hasNext() is false: the stack is empty. Sequence: [${visited.join(', ')}].` })
  return { input: levels, result: [...visited], frames }
}

// Pseudocode for the iterator class. Python line numbers match these line numbers exactly.
export const code = [
  'CLASS BSTIterator',
  '  FUNCTION init(root)',
  '    stack ← empty list',
  '    CALL pushLeft(root)',
  '  FUNCTION pushLeft(node)',
  '    WHILE node is not null',
  '      PUSH node onto stack',
  '      node ← node.left',
  '  FUNCTION next()',
  '    node ← POP(stack)',
  '    IF node.right is not null THEN',
  '      CALL pushLeft(node.right)',
  '    RETURN node.val',
  '  FUNCTION hasNext()',
  '    RETURN stack is not empty',
]

export const python = `class BSTIterator:
    def __init__(self, root):
        self.stack = []
        self._push_left(root)
    def _push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left
    def next(self):
        node = self.stack.pop()
        if node.right:
            self._push_left(node.right)
        return node.val
    def hasNext(self):
        return len(self.stack) > 0

class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def build_tree(levels):
    nodes = [TreeNode(v) if v is not None else None for v in levels]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        if 2 * i + 1 < len(nodes):
            node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes):
            node.right = nodes[2 * i + 2]
    return nodes[0]`

// Identity mapping: the Python class uses the same line numbers as the pseudocode.
export const pythonLineMap = Object.fromEntries(code.map((_, index) => [index + 1, index + 1]))
