// Iterative inorder traversal: dive left and push every node, then pop, visit and move right.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty result, an empty stack and curr at the root.' },
  { id: 'go_left', label: 'Go left', description: 'Push curr onto the stack and move to its left child until there is none.' },
  { id: 'pop_visit', label: 'Pop & visit', description: 'Pop the most recent pending node and record its value, because its left side is finished.' },
  { id: 'go_right', label: 'Go right', description: 'Move curr to the popped node\'s right child, then dive left again from there.' },
  { id: 'done', label: 'Complete', description: 'The stack is empty and every node has been recorded in inorder.' },
]

// Input is a JSON array in level order with null for a missing child (the usual LeetCode-style layout).
// Official constraints: 0 <= nodes <= 100 and -100 <= value <= 100.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array in level order, using null for a missing child, such as [1, null, 2].')
  }
  if (!Array.isArray(values)) throw new Error('The tree must be a JSON array.')
  if (values.length > 0 && values[0] === null) throw new Error('The first entry is the root, so it cannot be null.')
  if (values.filter(v => v !== null).length > 100) throw new Error('The tree may have at most 100 nodes.')
  if (!values.every(v => v === null || (Number.isInteger(v) && v >= -100 && v <= 100))) {
    throw new Error('Each value must be null or an integer from -100 to 100.')
  }
  return values
}

// Builds nodes from the level-order array. A node's id is its index in the array, so ids are stable.
export function buildTree(values) {
  if (values.length === 0 || values[0] === null) return null
  const make = index => (values[index] === null || values[index] === undefined ? null : { id: index, val: values[index], left: null, right: null })
  const root = make(0)
  const queue = [root]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (next < values.length) { node.left = make(next); if (node.left) queue.push(node.left); next++ }
    if (next < values.length) { node.right = make(next); if (node.right) queue.push(node.right); next++ }
  }
  return root
}

// Layout for drawing: x is the inorder position, y is the depth. Edges link parent id to child id.
function layout(root) {
  const nodes = []
  const edges = []
  const walk = (node, depth) => {
    if (!node) return
    walk(node.left, depth + 1)
    nodes.push({ id: node.id, val: node.val, x: nodes.length, y: depth })
    walk(node.right, depth + 1)
  }
  const collectEdges = node => {
    if (!node) return
    if (node.left) edges.push({ from: node.id, to: node.left.id })
    if (node.right) edges.push({ from: node.id, to: node.right.id })
    collectEdges(node.left)
    collectEdges(node.right)
  }
  walk(root, 0)
  collectEdges(root)
  const depth = nodes.reduce((max, node) => Math.max(max, node.y), 0)
  return { nodes, edges, count: nodes.length, depth }
}

export function buildTrace(values) {
  const root = buildTree(values)
  const tree = layout(root)
  const frames = []
  const result = []
  const stack = []
  const visited = []
  let curr = root
  const push = fields => frames.push({
    currentId: curr ? curr.id : null,
    stackIds: stack.map(node => node.id),
    stackVals: stack.map(node => node.val),
    visitedIds: [...visited],
    result: [...result],
    compare: null,
    why: null,
    ...fields,
  })

  if (!root) {
    push({ phase: 'init', activeLine: 2, why: 'An empty tree has no nodes, so there is nothing to traverse.', message: 'The tree is empty, so the result is [].' })
    push({ phase: 'done', activeLine: 9, why: 'Nothing was visited, so the empty result is final.', message: 'Return [].' })
    return { input: values, result: [], tree, frames }
  }

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until curr is empty and the stack is empty. Inorder visits the left subtree, then the node, then the right subtree, so the stack keeps pending nodes; the root ${root.val} starts as curr.`, message: `Start with result = [], stack = [], curr = node ${root.val} (the root).` })
  while (curr || stack.length) {
    const dove = []
    while (curr) {
      stack.push(curr)
      dove.push(curr)
      const pushed = curr
      curr = curr.left
      push({ phase: 'go_left', activeLine: 5, why: `Node ${pushed.val} must wait until its left side is finished, so it is pushed and we move to its left child${curr ? ` ${curr.val}` : ', which is missing'}.`, message: `Push ${pushed.val}. Go left to ${curr ? curr.val : 'nothing'}.` })
    }
    if (dove.length) {
      const last = dove[dove.length - 1]
      push({ phase: 'go_left', activeLine: 4, why: `The left-dive loop stops here because curr is null: ${last.val} has no left child, so the next pop returns ${last.val}.`, message: `The left dive ends at ${last.val}. Pop ${last.val} next.` })
    }
    const node = stack.pop()
    curr = node
    result.push(node.val)
    visited.push(node.id)
    push({ phase: 'pop_visit', activeLine: 7, why: `Pop ${node.val}: its left side is already finished, so ${node.val} is the next value in inorder.`, compare: result.length > 1 ? { left: { label: 'Previous value', value: result[result.length - 2] }, right: { label: 'Popped value', value: node.val }, op: result[result.length - 2] < node.val ? '<' : '>', verdict: 'Inorder appends values in traversal order.' } : null, message: `Pop ${node.val} and append it. result = [${result.join(', ')}].` })
    curr = node.right
    push({ phase: 'go_right', activeLine: 8, why: `${node.val} is recorded, so its right subtree is next: ${curr ? `curr becomes ${curr.val}` : `${node.val} has no right child, so curr stays null`}.`, message: curr ? `Move to the right child ${curr.val}.` : `${node.val} has no right child. Keep unwinding the stack.` })
  }

  push({ phase: 'done', activeLine: 9, why: 'The outer loop stops here because curr is null and the stack is empty, so every node has been recorded in inorder.', message: `Traversal complete. Inorder = [${result.join(', ')}].` })
  return { input: values, result: [...result], tree, frames }
}

export const code = [
  'FUNCTION inorderTraversal(root)',
  '  result ← empty list; stack ← empty; curr ← root',
  '  WHILE curr is not null OR stack is not empty',
  '    WHILE curr is not null',
  '      PUSH curr onto stack; curr ← curr.left',
  '    curr ← POP from stack',
  '    APPEND curr.val TO result',
  '    curr ← curr.right',
  '  RETURN result',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
class Solution:
    def inorderTraversal(self, root):
        result, stack, curr = [], [], root
        while curr or stack:
            while curr:
                stack.append(curr)
                curr = curr.left
            curr = stack.pop()
            result.append(curr.val)
            curr = curr.right
        return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 11, 6: 13, 7: 14, 8: 15, 9: 16 }
