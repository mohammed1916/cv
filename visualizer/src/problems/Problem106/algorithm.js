// Recursive reconstruction: the last postorder value is the root, its position in inorder splits the rest.
export const phases = [
  { id: 'start', label: 'Full arrays', description: 'Start with the complete inorder and postorder arrays.' },
  { id: 'visit', label: 'Take root', description: 'The last value of the current postorder slice is this subtree root.' },
  { id: 'compare', label: 'Locate root', description: 'Find the root in the inorder slice; values before it form the left subtree.' },
  { id: 'update', label: 'Create node', description: 'Create the node, then attach its right and left subtrees as they are built.' },
  { id: 'return', label: 'Return', description: 'This subtree is finished, or it is empty and becomes None.' },
  { id: 'done', label: 'Complete', description: 'The reconstructed tree reproduces both traversals.' },
]

// Input: JSON with equal-length inorder and postorder arrays of distinct integers (1 to 20 values).
export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.inorder) || !Array.isArray(data.postorder)) {
    throw new Error('Use an object with inorder and postorder arrays, for example {"inorder":[2,1,3],"postorder":[2,3,1]}.')
  }
  const { inorder, postorder } = data
  if (inorder.length < 1 || inorder.length > 20) throw new Error('Each traversal must have 1 to 20 values.')
  if (inorder.length !== postorder.length) throw new Error('Both traversals must have the same length.')
  if (![...inorder, ...postorder].every(Number.isInteger)) throw new Error('Every value must be an integer.')
  if (new Set(inorder).size !== inorder.length || new Set(postorder).size !== postorder.length) {
    throw new Error('Values in each traversal must be distinct.')
  }
  if (postorder.some(v => !inorder.includes(v))) throw new Error('Both traversals must contain the same values.')
  return { inorder, postorder }
}

function cloneTree(node) {
  return node && { value: node.value, left: cloneTree(node.left), right: cloneTree(node.right) }
}

// Index ranges [iLo, iHi) over inorder and [pLo, pHi) over postorder describe each call's slice.
export function buildTrace(input) {
  const { inorder, postorder } = input
  const n = inorder.length
  const position = new Map(inorder.map((value, index) => [value, index]))
  const frames = []
  let top = null
  const slices = (iLo, iHi, pLo, pHi) => ({
    range: { iLo, iHi, pLo, pHi },
    inorderSlice: inorder.slice(iLo, iHi),
    postorderSlice: postorder.slice(pLo, pHi),
  })
  const WHY = {
    start: 'The full arrays define the whole tree, so the search begins with the complete slices.',
    visit: 'In postorder the last value of a slice is always the root of that subtree.',
    compare: 'The root splits inorder: values before it form the left subtree, values after it the right.',
    update: 'A node is created first, then its subtrees are built and attached to it.',
    return: 'This subtree is finished, so the caller receives its node or None.',
    done: 'Every value is placed exactly once, so both traversals are reproduced.',
  }
  const snap = (phase, activeLine, message, extra = {}) =>
    frames.push({ phase, activeLine, message, tree: cloneTree(top), why: WHY[phase], compare: null, ...extra })

  function build(iLo, iHi, pLo, pHi) {
    const here = slices(iLo, iHi, pLo, pHi)
    if (iLo === iHi) {
      snap('compare', 2, 'The inorder slice is empty, so this child is None.', { ...here, compare: { left: { label: 'slice size', value: 0 }, right: { label: 'empty size', value: 0 }, op: '=', verdict: 'Empty, so the child is None.' } })
      snap('return', 3, 'Return None for the empty child.', here)
      return null
    }
    const rootVal = postorder[pHi - 1]
    snap('visit', 4, `Take ${rootVal}, the last postorder value in this slice, as the subtree root.`, { ...here, rootVal })
    const mid = position.get(rootVal)
    const leftCount = mid - iLo
    const split = { ...here, rootVal, mid, leftCount }
    snap('compare', 5, `Find ${rootVal} at inorder index ${mid}: ${leftCount} value(s) lie to its left, ${iHi - mid - 1} to its right.`, { ...split, compare: { left: { label: 'left count', value: leftCount }, right: { label: 'right count', value: iHi - mid - 1 }, op: leftCount === iHi - mid - 1 ? '=' : leftCount > iHi - mid - 1 ? '>' : '<', verdict: 'The two counts split the remaining values between the subtrees.' } })
    const node = { value: rootVal, left: null, right: null }
    if (top === null) top = node
    snap('update', 6, `Create node ${rootVal}.`, split)
    snap('update', 7, `Build the right subtree from inorder [${mid + 1}, ${iHi}) and postorder [${pLo + leftCount}, ${pHi - 1}).`, split)
    node.right = build(mid + 1, iHi, pLo + leftCount, pHi - 1)
    snap('update', 7, `Attach the right subtree under ${rootVal}.`, split)
    snap('update', 8, `Build the left subtree from inorder [${iLo}, ${mid}) and postorder [${pLo}, ${pLo + leftCount}).`, split)
    node.left = build(iLo, mid, pLo, pLo + leftCount)
    snap('update', 8, `Attach the left subtree under ${rootVal}.`, split)
    snap('return', 9, `Return node ${rootVal}.`, split)
    return node
  }

  snap('start', 1, `Start with inorder ${JSON.stringify(inorder)} and postorder ${JSON.stringify(postorder)}.`, slices(0, n, 0, n))
  const root = build(0, n, 0, n)
  snap('done', 9, 'Done. The tree reproduces both traversals.', slices(0, n, 0, n))
  return { input, result: root, frames }
}

export const code = [
  { line: 1, text: 'build(inorder, postorder):' },
  { line: 2, text: '  if inorder is empty:' },
  { line: 3, text: '    return None' },
  { line: 4, text: '  root_val = last value of postorder' },
  { line: 5, text: '  mid = position of root_val in inorder' },
  { line: 6, text: '  root = new node holding root_val' },
  { line: 7, text: '  root.right = build the subtree from the values after mid' },
  { line: 8, text: '  root.left = build the subtree from the values before mid' },
  { line: 9, text: '  return root' },
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(inorder, postorder):
    if not inorder:
        return None
    root_val = postorder[-1]
    mid = inorder.index(root_val)
    root = TreeNode(root_val)
    root.right = build_tree(inorder[mid+1:], postorder[mid:-1])
    root.left = build_tree(inorder[:mid], postorder[:mid])
    return root`

// Pseudocode line -> Python line of the same operation.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 11, 6: 12, 7: 13, 8: 14, 9: 15 }
