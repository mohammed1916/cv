// Mode values in a binary search tree: walk the tree in order, count each value, and keep the values with the top count.
// The input is a level-order array where null marks a missing child. Each present node consumes the next two
// entries as its left and right children, so nulls never shift later nodes onto the wrong parent.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty count map and a maximum count of 0.' },
  { id: 'traverse', label: 'Descend', description: 'Move into a subtree. In-order means the left subtree is handled before the node itself.' },
  { id: 'count', label: 'Count value', description: 'Add one occurrence of the current node value to the count map.' },
  { id: 'max_update', label: 'Raise maximum', description: 'This value now has the highest count seen so far, so the maximum moves up.' },
  { id: 'done', label: 'Complete', description: 'Collect every value whose count equals the maximum.' },
]

// Decodes the level-order array into nodes. Each node carries its index in the input as `id`.
export function decodeTree(values) {
  if (values.length === 0 || values[0] === null) return null
  const make = index => ({ id: index, val: values[index], left: null, right: null })
  const root = make(0)
  const queue = [root]
  let next = 1
  while (queue.length > 0 && next < values.length) {
    const node = queue.shift()
    if (next < values.length && values[next] !== null) { node.left = make(next); queue.push(node.left) }
    next += 1
    if (next < values.length && values[next] !== null) { node.right = make(next); queue.push(node.right) }
    next += 1
  }
  return root
}

// Official constraints: 1 to 10^4 nodes, every value an integer with |value| <= 10^5, and the tree is a
// binary search tree in which a left subtree holds values <= its node and a right subtree holds values >= it.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the tree as a level-order JSON array, using null for missing children.')
  }
  if (!Array.isArray(values)) throw new Error('The input must be an array.')
  if (values.length === 0 || values[0] === null) throw new Error('The tree needs at least one node, and the root cannot be null.')
  let nodes = 0
  for (const value of values) {
    if (value === null) continue
    if (!Number.isInteger(value) || Math.abs(value) > 100000) throw new Error('Each node value must be an integer between -10^5 and 10^5.')
    nodes += 1
  }
  if (nodes > 10000) throw new Error('The tree may have at most 10^4 nodes.')
  const root = decodeTree(values)
  // Check that no entry after the tree is complete is a real value; trailing nulls are allowed.
  const used = new Set()
  const mark = node => { if (node) { used.add(node.id); mark(node.left); mark(node.right) } }
  mark(root)
  values.forEach((value, index) => {
    if (value !== null && !used.has(index)) throw new Error('The array has values that are not attached to the tree.')
  })
  const isBst = (node, low, high) => !node
    || (node.val >= low && node.val <= high && isBst(node.left, low, node.val) && isBst(node.right, node.val, high))
  if (!isBst(root, -Infinity, Infinity)) throw new Error('The tree is not a binary search tree under the duplicate rule (left <= node <= right).')
  return values
}

export function buildTrace(values) {
  const frames = []
  const count = new Map()
  let maxCount = 0
  const snapshot = fields => frames.push({
    node: null, val: null, traverseTo: null, result: null, why: null, compare: null,
    ...fields,
    count: Object.fromEntries(count),
    maxCount,
  })

  const root = decodeTree(values)
  snapshot({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until every node has been counted. The walk goes in order, left subtree first, so the values come out sorted and equal values sit next to each other. The count map and maximum start empty at 0.`,
    message: 'Empty count map and maximum count 0.' })

  function inorder(node) {
    if (node === null) return
    if (node.left) snapshot({ phase: 'traverse', activeLine: 5, node: node.id, val: node.val, traverseTo: 'left',
      why: `Node ${node.val} has a left child, so the in-order walk goes there first. Everything on that side is at most ${node.val}, so it is counted before ${node.val} itself.`,
      message: `From ${node.val}, go into the left subtree first.` })
    inorder(node.left)
    count.set(node.val, (count.get(node.val) ?? 0) + 1)
    const prevMax = maxCount
    const occurrences = count.get(node.val)
    snapshot({ phase: 'count', activeLine: 6, node: node.id, val: node.val,
      why: `Value ${node.val} has been seen ${occurrences} time(s) so far. Adding this node makes ${occurrences} occurrence(s) for ${node.val}.`,
      compare: { left: { label: `Count of ${node.val}`, value: occurrences }, right: { label: 'Max so far', value: prevMax }, op: occurrences > prevMax ? '>' : '<=', verdict: occurrences > prevMax ? 'This value now beats the maximum.' : 'The maximum does not change.' },
      message: `Count ${node.val}: now ${occurrences} occurrence(s).` })
    if (occurrences > maxCount) {
      maxCount = occurrences
      snapshot({ phase: 'max_update', activeLine: 7, node: node.id, val: node.val,
        why: `The count ${occurrences} is greater than the previous maximum ${prevMax}, so ${node.val} is now the leader. Any value tied with it will be collected at the end.`,
        message: `The maximum count rises to ${maxCount}.` })
    }
    if (node.right) snapshot({ phase: 'traverse', activeLine: 8, node: node.id, val: node.val, traverseTo: 'right',
      why: `Node ${node.val} has a right child, so the walk moves there after finishing ${node.val}. The right side holds values at least ${node.val}.`,
      message: `From ${node.val}, go into the right subtree.` })
    inorder(node.right)
  }

  inorder(root)
  const result = [...count.entries()].filter(([, occurrences]) => occurrences === maxCount).map(([value]) => value).sort((a, b) => a - b)
  snapshot({ phase: 'done', activeLine: 10, result: [...result],
    why: `The walk stops here because every node has been visited and the recursion has returned to the root. The maximum count is ${maxCount}, so the modes are the values that reached it: [${result.join(', ')}].`,
    message: `Modes: [${result.join(', ')}] with count ${maxCount}.` })
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION findMode(root)',
  '  count ← empty map, maxCount ← 0',
  '  FUNCTION inorder(node)',
  '    IF node is null THEN RETURN',
  '    CALL inorder(node.left)',
  '    count[node.val] ← count[node.val] + 1',
  '    IF count[node.val] > maxCount THEN maxCount ← count[node.val]',
  '    CALL inorder(node.right)',
  '  inorder(root)',
  '  RETURN all values whose count equals maxCount',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def find_mode(root):
    count = {}
    max_count = 0
    def inorder(node):
        nonlocal max_count
        if node is None:
            return
        inorder(node.left)
        count[node.val] = count.get(node.val, 0) + 1
        if count[node.val] > max_count:
            max_count = count[node.val]
        inorder(node.right)
    inorder(root)
    return sorted(val for val, c in count.items() if c == max_count)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 12, 5: 14, 6: 15, 7: 16, 8: 18, 9: 19, 10: 20 }
