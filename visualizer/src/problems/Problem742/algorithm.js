import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const spec = JSON.parse(text)
  const { arr, k } = spec
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 30 || arr[0] === null) throw new Error('Use a level-order array of 1 to 30 entries with a non-null root.')
  const values = arr.filter(v => v !== null)
  if (values.some(v => !Number.isInteger(v) || v < 1 || v > 100) || new Set(values).size !== values.length) {
    throw new Error('Values are distinct integers from 1 to 100.')
  }
  if (!reachableValues(arr).includes(k)) throw new Error('k must be a node in the tree.')
  return spec
}

// Values that become nodes: an array entry after a missing parent is never placed in the tree.
export function reachableValues(arr) {
  const out = []
  const walk = node => {
    if (!node) return
    out.push(node.value)
    walk(node.left)
    walk(node.right)
  }
  walk(treeFromLevelOrder(arr))
  return out
}

export function buildTrace(spec) {
  const root = treeFromLevelOrder(spec.arr)
  const parent = new Map()
  const byValue = new Map()
  const link = node => {
    byValue.set(node.value, node)
    for (const child of [node.left, node.right]) {
      if (!child) continue
      parent.set(child.id, node)
      link(child)
    }
  }
  link(root)
  const start = byValue.get(spec.k)
  const neighbours = node => [node.left, node.right, parent.get(node.id)].filter(Boolean)
  const queue = [start]
  const seen = new Set([start.id])
  const dist = new Map([[start.id, 0]])
  const frames = [{ phase: 'start', activeLine: L('set queue to the target'), pythonLine: 40, node: start.id, queue: [start.value], visited: [start.id], nodeValue: start.value, distance: 0, addedValues: [start.value],
    why: `We do this step and repeat it until the first leaf leaves the queue. Search outward from the target, one edge at a time, so the first leaf reached is the closest. Here the queue holds only ${spec.k}, the target, and parent links count as edges.`,
    message: `Start at ${spec.k} and search outward. Parent links count as edges.` }]
  while (queue.length) {
    const node = queue.shift()
    if (!node.left && !node.right) {
      frames.push({ phase: 'found', activeLine: L('return its value'), pythonLine: 44, node: node.id, queue: queue.map(n => n.value), visited: [...seen], nodeValue: node.value, distance: dist.get(node.id), addedValues: [],
        why: `The loop stops here because ${node.value} has no left and no right child, so it is a leaf. Every node nearer to ${spec.k} was dequeued before it, so this leaf is the closest one.`,
        message: `${node.value} is a leaf at the smallest distance from ${spec.k}.` })
      return { input: spec, root: treeFromLevelOrder(spec.arr), result: node.value, frames }
    }
    let added = 0
    const addedValues = []
    for (const next of neighbours(node)) {
      if (seen.has(next.id)) continue
      seen.add(next.id)
      queue.push(next)
      added++
      addedValues.push(next.value)
      dist.set(next.id, dist.get(node.id) + 1)
    }
    frames.push({ phase: 'expand', activeLine: L('for each neighbour nxt'), pythonLine: 48, node: node.id, queue: queue.map(n => n.value), visited: [...seen], nodeValue: node.value, distance: dist.get(node.id), addedValues,
      why: `${node.value} has at least one child, so it is not a leaf and the search keeps going. Its ${added} unseen neighbour${added === 1 ? '' : 's'} join the back of the queue, so they are checked after every node that is nearer.`,
      message: `${node.value} is not a leaf: queue its unseen neighbours.` })
  }
  throw new Error('A tree always has a leaf.')
}

export const code = `build a parent link for every node, and find the target node whose value is k
set queue to the target, and seen to the target
while queue is not empty
  remove the first node from queue
  if the node has no left and no right child, return its value
  for each neighbour nxt of the left child, the right child, and the parent
    if nxt is not seen, mark it seen and add it to queue`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `from collections import deque

class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def build_tree(arr):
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

def find_closest_leaf(arr, k):
    root = build_tree(arr)
    parent = {}
    target = None
    stack = [root]
    while stack:
        node = stack.pop()
        if node.val == k:
            target = node
        for child in (node.left, node.right):
            if child:
                parent[child] = node
                stack.append(child)
    queue = deque([target])
    seen = {target}
    while queue:
        node = queue.popleft()
        if not node.left and not node.right:
            return node.val
        for nxt in (node.left, node.right, parent.get(node)):
            if nxt and nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return None`
const L = s => code.findIndex(c => c.text.includes(s)) + 1
