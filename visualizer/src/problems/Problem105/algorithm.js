// Recursive split: preorder[0] of the current slice is the root, and its position in the inorder slice
// separates the left subtree (values before it) from the right subtree (values after it).
export const phases = [
  { id: 'start', label: 'Full arrays', description: 'Start with the complete preorder and inorder arrays.' },
  { id: 'visit', label: 'Take root', description: 'The first value of the current preorder slice is the root of this subtree.' },
  { id: 'compare', label: 'Locate root', description: 'Find the root in the inorder slice: values before it form the left subtree, values after it the right.' },
  { id: 'update', label: 'Create node', description: 'Create the node and attach it to its parent, then build its children.' },
  { id: 'return', label: 'Return', description: 'This subtree is finished, or the slice is empty and the child is None.' },
  { id: 'done', label: 'Complete', description: 'The reconstructed tree reproduces both input traversals.' },
]

// Input: a JSON object {"preorder": [...], "inorder": [...]} with distinct integers.
// Visual limit (labelled): at most 20 values per traversal so every frame snapshot stays readable.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use a JSON object with preorder and inorder arrays, for example {"preorder":[2,1,3],"inorder":[1,2,3]}.')
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.preorder) || !Array.isArray(data.inorder)) {
    throw new Error('Use an object with preorder and inorder arrays, for example {"preorder":[2,1,3],"inorder":[1,2,3]}.')
  }
  const { preorder, inorder } = data
  if (preorder.length < 1 || preorder.length > 20) throw new Error('Visual limit: each traversal may have 1 to 20 values.')
  if (preorder.length !== inorder.length) throw new Error('Both traversals must have the same length.')
  if (![...preorder, ...inorder].every(Number.isInteger)) throw new Error('Every value must be an integer.')
  if (new Set(preorder).size !== preorder.length || new Set(inorder).size !== inorder.length) {
    throw new Error('Values in each traversal must be distinct.')
  }
  if (inorder.some(v => !preorder.includes(v))) throw new Error('Both traversals must contain the same values.')
  return { preorder, inorder }
}

function snapshotTree(node) {
  return node ? { value: node.value, left: snapshotTree(node.left), right: snapshotTree(node.right) } : null
}

// Line numbers (1-based) shared by the pseudocode and the frame highlights.
const LINE = { start: 1, empty: 3, visit: 4, compare: 5, create: 6, left: 7, right: 8, ret: 9 }

export function buildTrace(input) {
  const { preorder: pre, inorder: ino } = input
  const pos = new Map(ino.map((v, i) => [v, i]))
  const frames = []
  const holder = { root: null }
  const placed = []

  const frame = (phase, activeLine, message, extra = {}) => {
    const { why = null, compare = null, ...rest } = extra
    frames.push({
      phase, activeLine, message, why, compare,
      snapshot: { preorder: pre, inorder: ino, tree: snapshotTree(holder.root), placed: placed.map(p => ({ ...p })), root: null, mid: null, preRange: null, inRange: null, ...rest },
    })
  }

  // ps..pe is a preorder slice and is..ie an inorder slice holding the same values.
  function build(ps, pe, is, ie, parent, side) {
    if (ps >= pe) {
      frame('return', LINE.empty, `An empty ${side} slice means this child is None.`, { why: `The ${side} slice has no values left, so the recursion stops here and this child is None.`, compare: { left: { label: 'Slice start', value: ps }, right: { label: 'Slice end', value: pe }, op: '>=', verdict: 'The slice is empty, so this branch stops.' }, preRange: [ps, pe], inRange: [is, ie] })
      return
    }
    const rootVal = pre[ps]
    frame('visit', LINE.visit, `Preorder's first value in this slice is ${rootVal}, so it is the root here.`,
      { why: 'The first preorder value of this slice is the root of this subtree.', preRange: [ps, pe], inRange: [is, ie], root: rootVal })
    const mid = pos.get(rootVal)
    if (mid === undefined || mid < is || mid >= ie) throw new Error(`The traversals disagree at ${rootVal}: no split matches both slices.`)
    const leftSize = mid - is
    for (let k = ps + 1; k <= ps + leftSize; k++) {
      if (!(pos.get(pre[k]) >= is && pos.get(pre[k]) < mid)) throw new Error(`The traversals disagree at ${rootVal}: its left part does not match.`)
    }
    for (let k = ps + leftSize + 1; k < pe; k++) {
      if (!(pos.get(pre[k]) > mid && pos.get(pre[k]) < ie)) throw new Error(`The traversals disagree at ${rootVal}: its right part does not match.`)
    }
    frame('compare', LINE.compare, `${rootVal} sits at inorder position ${mid}. ${leftSize} values before it form the left subtree.`,
      { why: 'Its position in the inorder slice separates the left values from the right values.', compare: { left: { label: 'Root position', value: mid }, right: { label: 'Slice start', value: is }, op: '>=', verdict: 'The root lies inside the slice, so the split is valid.' }, preRange: [ps, pe], inRange: [is, ie], root: rootVal, mid })
    const node = { value: rootVal, left: null, right: null }
    if (parent) parent[side] = node
    else holder.root = node
    placed.push({ value: rootVal, parent: parent ? parent.value : null, side: parent ? side : 'root' })
    frame('update', LINE.create, `Create node ${rootVal}${parent ? ` as the ${side} child of ${parent.value}` : ' as the root'}.`,
      { why: `Node ${rootVal} is created and linked before its left and right child slices are built, so each child has a parent to attach to.`, preRange: [ps, pe], inRange: [is, ie], root: rootVal, mid })
    build(ps + 1, ps + 1 + leftSize, is, mid, node, 'left')
    build(ps + 1 + leftSize, pe, mid + 1, ie, node, 'right')
    frame('return', LINE.ret, `Subtree rooted at ${rootVal} is complete. Return it to its parent.`,
      { why: `Both child slices of ${rootVal} are built, so the recursion backtracks: this subtree is complete and returns to its parent.`, preRange: [ps, pe], inRange: [is, ie], root: rootVal, mid })
  }

  frame('start', LINE.start, `Start with all ${pre.length} values. Preorder gives roots; inorder shows which values lie on each side.`,
    { why: 'Preorder gives the root of each subtree, and inorder shows which values fall on each side.', preRange: [0, pre.length], inRange: [0, ino.length] })
  build(0, pre.length, 0, ino.length, null, 'root')
  const result = holder.root
  frame('done', LINE.ret, 'Both traversals of the completed tree match the input.', { why: 'The rebuilt tree matches both traversals, so the reconstruction is complete.', preRange: [0, pre.length], inRange: [0, ino.length] })
  return { input, result, frames }
}

export const code = [
  'FUNCTION build(preorder, inorder)',
  '  IF preorder is empty THEN',
  '    RETURN None',
  '  root_val ← first value of preorder',
  '  mid ← position of root_val in inorder',
  '  root ← new node holding root_val',
  '  root.left ← build the values before mid in both lists',
  '  root.right ← build the values after mid in both lists',
  '  RETURN root',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(preorder, inorder):
    if not preorder:
        return None
    root_val = preorder[0]
    mid = inorder.index(root_val)
    root = TreeNode(root_val)
    root.left = build_tree(preorder[1:mid + 1], inorder[:mid])
    root.right = build_tree(preorder[mid + 1:], inorder[mid + 1:])
    return root`

// Pseudocode line -> Python line. The Python view has a TreeNode class above the function.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 11, 6: 12, 7: 13, 8: 14, 9: 15 }
