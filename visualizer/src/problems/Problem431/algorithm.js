// Encode an N-ary tree as a binary tree: the first child becomes the binary left child,
// and every later sibling hangs off the previous sibling's binary right link.

export const phases = [
  { id: 'start', label: 'Start', description: 'Call encode on the root of the N-ary tree.' },
  { id: 'descend', label: 'Create node', description: 'Create the binary node for the current N-ary node and check whether it has children.' },
  { id: 'link-left', label: 'Left link', description: 'Encode the first child, make it the binary left child, and start the sibling chain there.' },
  { id: 'link-right', label: 'Right link', description: 'Encode each later child and attach it as the right link of the previous sibling.' },
  { id: 'return', label: 'Return', description: 'Return the binary node for this N-ary node; its right links hold the sibling order.' },
]

// Visual limits only: the solver accepts any size. Values are kept to plain integers so the
// notation stays readable. The official value and size limits are not verified locally
// (no cached statement for 431 in local-reference/leetcode/raw).
export const MAX_VISUAL_NODES = 30
const VALUE_PATTERN = /^\d{1,4}$/

// Notation (authored for this visual): the root value, then each group of children
// separated by "->". The first child group hangs under the root; each later group hangs
// under the last child of the previous group. Example: "10->20,30,40->50,60" means
// 10 has children 20, 30, 40, and 40 has children 50, 60. An empty string is an empty tree.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (source === '') return { root: null, count: 0 }
  const groups = source.split('->').map(group => group.split(',').map(item => item.trim()))
  if (groups[0].length !== 1) throw new Error('Start with one root value, for example "10->20,30".')
  const seen = new Set()
  const make = item => {
    if (!VALUE_PATTERN.test(item)) throw new Error(`"${item}" is not a value from 0 to 9999.`)
    const val = Number(item)
    if (seen.has(val)) throw new Error(`Value ${val} appears more than once.`)
    seen.add(val)
    return { val, children: [] }
  }
  const root = make(groups[0][0])
  let anchor = root
  for (const items of groups.slice(1)) {
    if (items.some(item => item === '')) throw new Error('Each child group needs values between the arrows.')
    anchor.children = items.map(make)
    anchor = anchor.children.at(-1)
  }
  if (seen.size > MAX_VISUAL_NODES) throw new Error(`This visualizer shows at most ${MAX_VISUAL_NODES} nodes (a visual limit).`)
  return { root, count: seen.size }
}

export function buildTrace(parsed) {
  const root = parsed?.root ?? null
  const frames = []
  const binaryNodes = []
  const binaryLinks = []
  const path = []
  const snap = (phase, activeLine, message, current, why = '', compare = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    current,
    path: [...path],
    binaryNodes: [...binaryNodes],
    binaryLinks: binaryLinks.map(link => ({ ...link })),
  })

  // Returns the binary node value for this N-ary node (the value is unique, so it is also the id).
  function encode(node) {
    path.push(node.val)
    snap('descend', 2, `encode(${node.val}): the node is not empty, so continue.`, node.val,
      `We encode each N-ary node and repeat for its children. The recursion stops at leaves, then each call returns its binary node. Node ${node.val} is not empty, so it is encoded.`)
    binaryNodes.push(node.val)
    snap('descend', 3, `Create binary node ${node.val} for N-ary node ${node.val}.`, node.val,
      `The binary node keeps the same value. Its links are filled in next, from the children.`)
    if (node.children.length === 0) {
      snap('descend', 4, `${node.val} has no children, so there are no links to make.`, node.val,
        `With no children, the left link stays empty, and this call moves to its return.`,
        { left: { label: 'Children', value: 0 }, right: { label: 'Needed', value: 1 }, op: '<', verdict: 'No children, so no links are made.' })
    } else {
      snap('descend', 4, `${node.val} has ${node.children.length} children.`, node.val,
        `Node ${node.val} has children, so its first child becomes the binary left child and the rest chain as right links.`,
        { left: { label: 'Children', value: node.children.length }, right: { label: 'Needed', value: 1 }, op: '>=', verdict: 'At least one child, so links follow.' })
      const first = encode(node.children[0])
      binaryLinks.push({ from: node.val, to: first, side: 'left' })
      snap('link-left', 5, `Left link: ${node.val} → ${first}, the first child's binary node.`, node.val,
        `The first child is the only child that hangs directly under the node in the binary tree, so the left link points to it.`)
      let sibling = first
      snap('link-left', 6, `sibling ← ${sibling}, the binary left child.`, node.val,
        `The sibling pointer starts at the first child, so the next child can be attached to its right.`)
      for (const child of node.children.slice(1)) {
        snap('link-right', 7, `Next child ${child.val} of ${node.val}.`, node.val,
          `Child ${child.val} is a later sibling, so it hangs off the right link of the previous sibling ${sibling}.`)
        const encoded = encode(child)
        binaryLinks.push({ from: sibling, to: encoded, side: 'right' })
        snap('link-right', 8, `Right link: ${sibling} → ${encoded}, chaining the next sibling.`, node.val,
          `Sibling ${encoded} becomes the right link of ${sibling}, which keeps the children in their original order.`)
        sibling = encoded
        snap('link-right', 9, `sibling ← ${sibling}.`, node.val,
          `The loop moves on: the newest sibling becomes the anchor for the next child.`)
      }
    }
    path.pop()
    snap('return', 10, `encode(${node.val}) returns binary node ${node.val}.`, node.val,
      `Backtrack: all children of ${node.val} are linked, so this call returns to its parent. The parent's right link or left link now points here.`)
    return node.val
  }

  snap('start', 1, root ? `Start encode with root ${root.val}.` : 'Start encode with an empty tree.', null,
    'We encode the tree one node at a time: a node keeps its value, its first child goes on the left, and its later siblings chain on the right. Each call returns after its children are done.')
  if (!root) {
    snap('return', 2, 'Empty tree: return None.', null,
      'The loop stops here because there is no node to encode. The empty tree returns None.')
    return { input: parsed, result: { root: null, links: [] }, frames }
  }
  const rootVal = encode(root)
  return { input: parsed, result: { root: rootVal, links: binaryLinks.map(link => ({ ...link })) }, frames }
}

export const code = [
  'FUNCTION encode(root)',
  '  IF root is empty THEN RETURN empty',
  '  binary ← new binary node with root.value',
  '  IF root has children:',
  '    binary.left ← encode(first child)',
  '    sibling ← binary.left',
  '    FOR EACH later child:',
  '      sibling.right ← encode(child)',
  '      sibling ← sibling.right',
  '  RETURN binary',
]

export const python = `class NaryNode:
    def __init__(self, val, children=None):
        self.val = val
        self.children = children or []

class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def encode(root):
    if not root:
        return None
    binary = TreeNode(root.val)
    if root.children:
        binary.left = encode(root.children[0])
        sibling = binary.left
        for child in root.children[1:]:
            sibling.right = encode(child)
            sibling = sibling.right
    return binary`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = {
  1: 12,
  2: 13,
  3: 15,
  4: 16,
  5: 17,
  6: 18,
  7: 19,
  8: 20,
  9: 21,
  10: 22,
}
