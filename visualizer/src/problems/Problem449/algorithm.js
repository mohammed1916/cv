// Serialize a BST as its preorder values, comma-separated, with no null markers. Deserialize by reading
// values in order: each value must fall inside the bounds set by its ancestors, otherwise it belongs to a
// later subtree and the current call returns an empty child.
import { fromLevelOrder, toLevelOrder } from '../../components/shared/binaryTree.js'

// Official constraints (checked against the local statement copy): 0 <= nodes <= 10^4, 0 <= value <= 10^4,
// the input is a binary search tree. Visual/format limit: values must be distinct, because the
// preorder string has no null markers and duplicates cannot be told apart by bounds alone.
const MAX_NODES = 10000
const MAX_VALUE = 10000

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin serializing with an empty output list.' },
  { id: 'write_node', label: 'Write node', description: 'Append this node value, then serialize its left subtree and then its right subtree.' },
  { id: 'null_node', label: 'Empty child', description: 'An empty child writes nothing and returns.' },
  { id: 'serialized', label: 'Serialized', description: 'The preorder values form the string.' },
  { id: 'deserialize_start', label: 'Read string', description: 'Split the string into values and start the read position at the first value.' },
  { id: 'read_value', label: 'Read value', description: 'Look at the next value and the bounds passed down from its ancestors.' },
  { id: 'bound_reject', label: 'Out of bounds', description: 'The value is outside the bounds, so it belongs to a later subtree. Return an empty child without consuming it.' },
  { id: 'build_node', label: 'Build node', description: 'The value fits, so consume it, create the node, then build its left and right subtrees with tighter bounds.' },
  { id: 'done', label: 'Complete', description: 'The rebuilt tree is returned.' },
]

export function parseInput(text) {
  let slots
  try {
    slots = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the tree as a JSON level-order array with null for missing children, for example [2,1,3].')
  }
  if (!Array.isArray(slots)) throw new Error('The tree must be a JSON array.')
  const count = slots.filter(slot => slot !== null).length
  if (count > MAX_NODES) throw new Error(`At most ${MAX_NODES} nodes.`)
  slots.forEach((slot, index) => {
    if (slot !== null && (!Number.isInteger(slot) || slot < 0 || slot > MAX_VALUE)) {
      throw new Error(`Entry ${index} must be an integer from 0 to ${MAX_VALUE}, or null.`)
    }
  })
  const root = fromLevelOrder(slots)
  const inorder = []
  const walk = node => { if (node) { walk(node.left); inorder.push(node.val); walk(node.right) } }
  walk(root)
  if (new Set(inorder).size !== inorder.length) throw new Error('This page assumes distinct values, because the serialized form has no null markers.')
  for (let k = 1; k < inorder.length; k++) {
    if (inorder[k] < inorder[k - 1]) throw new Error('The tree must be a binary search tree: every left value is smaller than its ancestor and every right value is larger.')
  }
  return root
}

// Builds the rebuilt tree from the placed nodes so far. Parents are always placed before children.
function nest(placed) {
  const byPath = new Map()
  let root = null
  for (const { path, val } of placed) {
    const node = { val, left: null, right: null }
    byPath.set(path, node)
    if (path === '') root = node
    else byPath.get(path.slice(0, -1))[path.endsWith('L') ? 'left' : 'right'] = node
  }
  return root
}

const bound = value => (Number.isFinite(value) ? value : null)

export function buildTrace(root) {
  const frames = []
  const written = []
  const serial = []
  const placed = []
  const snap = fields => frames.push({
    current: null, val: null, pos: null, low: null, high: null, values: null,
    ...fields,
    written: [...written],
    out: [...serial],
    rebuilt: nest(placed),
  })

  snap({ why: `We do this step and repeat it until every node has been written, then read the values back using bounds. The output list is empty and the walk starts at the root.`, phase: 'start', activeLine: 2, message: 'Start with an empty output list.' })
  function write(node, path) {
    if (node === null) {
      snap({ why: 'This child is empty, so nothing is written and the call returns. Empty children are the base case of the walk.', phase: 'null_node', activeLine: 4, message: 'Empty child: write nothing and return.' })
      return
    }
    serial.push(String(node.val))
    written.push(path)
    snap({ why: `Node ${node.val} is at ${path === '' ? 'the root' : path}. Preorder writes a node before its left and right subtrees, so ${node.val} goes into the output now.`, phase: 'write_node', current: path, val: node.val, activeLine: 5, message: `Write ${node.val} in preorder.` })
    write(node.left, path + 'L')
    write(node.right, path + 'R')
  }
  write(root, '')

  const text = serial.join(',')
  snap({ why: `Every node has been written, so the walk stops. Joining the output with commas gives the string ${text}, the whole serialized form.`, phase: 'serialized', activeLine: 9, message: `Serialized: "${text}".` })

  const values = text === '' ? [] : text.split(',').map(Number)
  let pos = 0
  snap({ why: `The string is split into ${values.length} value(s) and the read position starts at 0. The build consumes values in this same preorder order.`, phase: 'deserialize_start', activeLine: 12, pos, values, message: `Read ${values.length} value(s) from the start of the string.` })

  function build(low, high, path) {
    if (pos === values.length) {
      snap({ why: `All ${values.length} values have been read, so there is nothing left to place. Return an empty child, which stops this branch of the build.`, phase: 'null_node', activeLine: 14, pos, low: bound(low), high: bound(high), message: 'No values left: return an empty child.' })
      return null
    }
    const v = values[pos]
    snap({ why: `Read ${v} at position ${pos}. It must fall between the bounds from its ancestors, (${bound(low) ?? '-∞'}, ${bound(high) ?? '+∞'}), to belong in this subtree.`, compare: { left: { label: 'Value', value: v }, right: { label: 'Upper bound', value: bound(high) ?? '+∞' }, op: v > high ? '>' : '<=', verdict: v > high ? 'Above the upper bound, so it is not in this subtree.' : 'Not above the upper bound, so the lower bound is checked next.' }, phase: 'read_value', activeLine: 15, pos, val: v, low: bound(low), high: bound(high), message: `Read ${v} at position ${pos}; bounds (${bound(low) ?? '−∞'}, ${bound(high) ?? '+∞'}).` })
    if (v < low || v > high) {
      snap({ why: `${v} is outside (${bound(low) ?? '-∞'}, ${bound(high) ?? '+∞'}), so it belongs to a later subtree. This branch stops here without consuming ${v}.`, phase: 'bound_reject', activeLine: 16, pos, val: v, low: bound(low), high: bound(high), message: `${v} is outside the bounds, so it belongs to a later subtree.` })
      return null
    }
    pos += 1
    const node = { val: v, left: null, right: null }
    placed.push({ path, val: v })
    snap({ why: `${v} fits the bounds, so consume it and create the node at ${path === '' ? 'the root' : path}. Its left subtree takes values below ${v}, and its right subtree takes values above it.`, phase: 'build_node', activeLine: 18, pos, val: v, current: path, low: bound(low), high: bound(high), message: `Create node ${v}; its left subtree uses bounds (${bound(low) ?? '−∞'}, ${v}).` })
    node.left = build(low, v, path + 'L')
    node.right = build(v, high, path + 'R')
    return node
  }

  const tree = build(-Infinity, Infinity, '')
  snap({ why: `The loop stops here because every value has been consumed. The rebuilt tree has ${placed.length} node(s), the same count as the input.`, phase: 'done', activeLine: 22, pos, message: `Done. The rebuilt tree has ${placed.length} node(s).` })
  return { input: toLevelOrder(root), result: { serialized: text, tree }, frames }
}

export const code = [
  'FUNCTION serialize(root)',
  '  out ← empty list',
  '  FUNCTION write(node)',
  '    IF node is null THEN RETURN',
  '    APPEND node.val TO out',
  '    write(node.left)',
  '    write(node.right)',
  '  write(root)',
  '  RETURN join(out, ",")',
  'FUNCTION deserialize(data)',
  '  values ← split data on "," as integers (empty text gives no values)',
  '  pos ← 0',
  '  FUNCTION build(low, high)',
  '    IF pos = length(values) THEN RETURN null',
  '    v ← values[pos]',
  '    IF v < low OR v > high THEN RETURN null',
  '    pos ← pos + 1',
  '    node ← new node with value v',
  '    node.left ← build(low, v)',
  '    node.right ← build(v, high)',
  '    RETURN node',
  '  RETURN build(-infinity, +infinity)',
]

export const python = `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def serialize(root):
    out = []
    def write(node):
        if node is None:
            return
        out.append(str(node.val))
        write(node.left)
        write(node.right)
    write(root)
    return ','.join(out)

def deserialize(data):
    values = [int(x) for x in data.split(',')] if data else []
    pos = 0
    def build(low, high):
        nonlocal pos
        if pos == len(values):
            return None
        v = values[pos]
        if v < low or v > high:
            return None
        pos += 1
        node = TreeNode(v)
        node.left = build(low, v)
        node.right = build(v, high)
        return node
    return build(float('-inf'), float('inf'))`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 12, 6: 13, 7: 14, 8: 15, 9: 16, 10: 18, 11: 19, 12: 20, 13: 21, 14: 23, 15: 25, 16: 26, 17: 28, 18: 29, 19: 30, 20: 31, 21: 32, 22: 33 }
