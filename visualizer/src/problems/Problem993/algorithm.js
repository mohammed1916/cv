import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

function valuesIn(root) {
  const found = []
  const stack = root ? [root] : []
  while (stack.length) {
    const node = stack.pop()
    found.push(node.value)
    if (node.left) stack.push(node.left)
    if (node.right) stack.push(node.right)
  }
  return found
}

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.arr) || !Number.isInteger(data.x) || !Number.isInteger(data.y)) {
    throw new Error('Use {"arr": [...], "x": n, "y": n} with a level-order array and two integer values.')
  }
  const { arr, x, y } = data
  if (arr.length < 2 || arr.length > 15 || arr[0] === null) throw new Error('arr must be a level-order array of 2 to 15 entries with a non-null root.')
  const values = arr.filter(v => v !== null)
  if (values.some(v => !Number.isInteger(v) || v < 0 || v > 99)) throw new Error('Node values are integers from 0 to 99, or null.')
  if (new Set(values).size !== values.length) throw new Error('Node values must be unique.')
  if (x === y) throw new Error('x and y must be different values.')
  const placed = valuesIn(treeFromLevelOrder(arr))
  if (!placed.includes(x) || !placed.includes(y)) throw new Error('x and y must both be placed in the tree (a value after a missing parent is never placed).')
  return { arr, x, y }
}

const IDEA = 'We walk the tree level by level and repeat, taking one node at a time, until both values are found or the queue is empty.'

export function buildTrace(input) {
  const { arr, x, y } = input
  const root = treeFromLevelOrder(arr)
  const frames = [{ phase: 'start', activeLine: L('set queue to hold'), pythonLine: P('queue = deque('), node: null, depths: {}, found: new Map(), result: null, compare: null, why: `The walk starts at the root with depth 0, and no value is recorded yet. Depth and parent are known for every node as it is dequeued, so the cousin test can read them later.`, message: `Search for ${x} and ${y} with a breadth-first walk. Each node records its depth and parent.` }]
  const queue = [{ node: root, parent: null, depth: 0 }]
  const seen = new Map()
  const depths = {}
  let result = null
  for (let head = 0; head < queue.length && result === null; head++) {
    const { node, parent, depth } = queue[head]
    depths[node.id] = depth
    frames.push({ phase: 'visit', activeLine: L('take the front entry'), pythonLine: P('node, parent, depth = queue.popleft()'), node: node.id, depths: { ...depths }, found: new Map(seen), result: null, compare: null, why: `The queue is first-in first-out, so this node is the next one in level order. It is at depth ${depth}, which is what decides whether it can be a cousin.`, message: `Dequeue ${node.value} at depth ${depth}${parent === null ? ' (the root has no parent)' : `, child of ${parent}`}.` })
    if (node.value === x || node.value === y) {
      seen.set(node.value, { depth, parent, id: node.id })
      frames.push({ phase: 'found', activeLine: L('record the depth and parent of node'), pythonLine: P('seen[node.val] = (depth, parent)'), node: node.id, depths: { ...depths }, found: new Map(seen), result: null, compare: null, why: `${node.value} is one of the two targets, so its depth ${depth} and parent ${parent ?? 'none'} are stored for the comparison.`, message: `Record ${node.value}: depth ${depth}, parent ${parent ?? 'none'}.` })
    }
    if (seen.has(x) && seen.has(y)) {
      const a = seen.get(x), b = seen.get(y)
      result = a.depth === b.depth && a.parent !== b.parent
      const why = result
        ? `${x} and ${y} are cousins: both at depth ${a.depth} with different parents.`
        : a.depth !== b.depth ? `${x} and ${y} are not cousins: depths ${a.depth} and ${b.depth} differ.` : `${x} and ${y} are not cousins: they share parent ${a.parent}.`
      frames.push({ phase: 'done', activeLine: L('return true when'), pythonLine: P('return dx == dy and px != py'), node: null, depths: { ...depths }, found: new Map(seen), result,
      compare: { left: { label: `Depth of ${x}`, value: a.depth }, right: { label: `Depth of ${y}`, value: b.depth }, op: a.depth === b.depth ? '==' : '!=', verdict: a.depth === b.depth ? 'Same depth, so the parents decide.' : 'Different depths, so they are not cousins.' },
      why: `The loop stops here because both ${x} and ${y} are recorded, so the cousin test can run. ${why}`, message: why })
      break
    }
    if (node.left) queue.push({ node: node.left, parent: node.value, depth: depth + 1 })
    if (node.right) queue.push({ node: node.right, parent: node.value, depth: depth + 1 })
  }
  if (result === null) {
    result = false
    frames.push({ phase: 'done', activeLine: L('return false'), pythonLine: P('return False'), node: null, depths: { ...depths }, found: new Map(seen), result, compare: null, why: 'The loop stops here because the queue ran out before both values were recorded, so there is no cousin pair to report. Return false.', message: 'The walk finished without finding both values.' })
  }
  if (frames.length) frames[0].why = `${IDEA} ${frames[0].why}`
  return { input, root, result, frames }
}

export const code = `cousins in a binary tree (root, x, y):
  set queue to hold (root, no parent, depth 0)
  set seen to an empty record
  while the queue is not empty:
    take the front entry as node, parent, depth
    if node holds x or y then
      record the depth and parent of node under its value in seen
    if both x and y are recorded in seen then
      read the depth and parent of x and of y
      return true when the depths are equal and the parents differ
    if node has a left child then
      add (left child, node's value, depth + 1) to the back of the queue
    if node has a right child then
      add (right child, node's value, depth + 1) to the back of the queue
  return false`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    queue = [root]
    cursor = 1
    for node in queue:
        if cursor < len(arr) and arr[cursor] is not None:
            node.left = TreeNode(arr[cursor])
            queue.append(node.left)
        cursor += 1
        if cursor < len(arr) and arr[cursor] is not None:
            node.right = TreeNode(arr[cursor])
            queue.append(node.right)
        cursor += 1
    return root

def is_cousins(arr, x, y):
    root = build(arr)
    queue = deque([(root, None, 0)])
    seen = {}
    while queue:
        node, parent, depth = queue.popleft()
        if node.val in (x, y):
            seen[node.val] = (depth, parent)
        if x in seen and y in seen:
            dx, px = seen[x]
            dy, py = seen[y]
            return dx == dy and px != py
        if node.left:
            queue.append((node.left, node.val, depth + 1))
        if node.right:
            queue.append((node.right, node.val, depth + 1))
    return False
`
