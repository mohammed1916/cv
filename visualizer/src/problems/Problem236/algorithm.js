// Lowest common ancestor in a binary tree by post-order recursion.
// The tree is a level-order array (null marks a missing node); node i has children 2i+1 and 2i+2.

export const phases = [
  { id: 'start', label: 'Start', description: 'Call the recursive search on the root.' },
  { id: 'empty', label: 'Empty position', description: 'No node here, so return null.' },
  { id: 'found-target', label: 'Found p or q', description: 'This node is one of the targets, so return it without searching below.' },
  { id: 'recurse-left', label: 'Search left', description: 'Ask the left subtree whether it contains p or q, or their LCA.' },
  { id: 'recurse-right', label: 'Search right', description: 'Ask the right subtree the same question, now that the left answer is known.' },
  { id: 'lca-found', label: 'Split point', description: 'Both sides returned a target, so this node is the lowest common ancestor.' },
  { id: 'pass-up', label: 'Pass up', description: 'Only one side returned something, so pass that result up unchanged.' },
  { id: 'done', label: 'Complete', description: 'Return the lowest common ancestor.' },
]

// Official constraints: 2 <= node count <= 10^5, unique values, p != q, and both p and q exist in the tree.
// Visual limit: the level-order array may have at most 15 entries (four levels) so the tree fits the canvas.
export const VISUAL_MAX_ENTRIES = 15

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with a root array, p and q, for example {"root": [3, 5, 1, 6, 2], "p": 5, "q": 1}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.root)) throw new Error('Input needs a root array plus integer p and q.')
  const { root, p, q } = parsed
  if (!Number.isInteger(p) || !Number.isInteger(q)) throw new Error('p and q must be integers.')
  if (p === q) throw new Error('p and q must be different values.')
  if (root.length > VISUAL_MAX_ENTRIES) throw new Error(`Visual limit: at most ${VISUAL_MAX_ENTRIES} array entries. The official limit is far larger.`)
  if (root.length === 0 || root[0] === null) throw new Error('The root must not be null.')
  if (!root.every(value => value === null || Number.isInteger(value))) throw new Error('Every node value must be an integer or null.')
  root.forEach((value, index) => {
    if (value !== null && index > 0 && root[Math.floor((index - 1) / 2)] === null) {
      throw new Error('A node has a parent position that is empty, so the array is not a valid level-order tree.')
    }
  })
  const present = root.filter(value => value !== null)
  if (present.length < 2) throw new Error('The tree needs at least two nodes.')
  if (new Set(present).size !== present.length) throw new Error('Node values must be unique.')
  if (!present.includes(p)) throw new Error(`p = ${p} is not in the tree.`)
  if (!present.includes(q)) throw new Error(`q = ${q} is not in the tree.`)
  return { root: [...root], p, q }
}

export function buildTrace({ root, p, q }) {
  const frames = []
  const found = []
  const snap = fields => frames.push({
    found: [...found], current: null, leftResult: null, rightResult: null, returned: null, lca: null, why: null, compare: null,
    result: null, pVal: p, qVal: q, ...fields,
  })

  function search(index) {
    if (index >= root.length || root[index] === null) {
      snap({ phase: 'empty', activeLine: 2, current: index, returned: null,
        why: `Position ${index} is past the array or holds no node, so there is nothing to search here. Return null to the parent, which means nothing was found on this side.`,
        message: `Position ${index} is empty: return null.` })
      return null
    }
    const value = root[index]
    if (value === p || value === q) {
      found.push(value)
      snap({ phase: 'found-target', activeLine: 3, current: index, returned: index,
        why: `${value} is a target, so return it at once. If the other target sits below it, the parent still receives this node as its answer.`,
        compare: { left: { label: 'Node value', value }, right: { label: value === p ? 'p' : 'q', value: value === p ? p : q }, op: '=', verdict: 'They match, so this node is one of the targets.' },
        message: `${value} is ${value === p ? 'p' : 'q'}: return it without searching below.` })
      return index
    }
    snap({ phase: 'recurse-left', activeLine: 4, current: index,
      why: `Node ${value} is not a target, so the answer could still be in its left subtree. Search the left child at position ${2 * index + 1} first.`,
      message: `Node ${value}: search its left subtree.` })
    const left = search(2 * index + 1)
    const leftValue = left === null ? null : root[left]
    snap({ phase: 'recurse-right', activeLine: 5, current: index, leftResult: leftValue,
      why: `The left search returned ${leftValue ?? 'null'}. Node ${value} still needs its right subtree, so search the right child at position ${2 * index + 2}.`,
      message: `Left subtree returned ${leftValue ?? 'null'}. Now search the right subtree of ${value}.` })
    const right = search(2 * index + 2)
    const rightValue = right === null ? null : root[right]
    if (left !== null && right !== null) {
      snap({ phase: 'lca-found', activeLine: 6, current: index, lca: index, returned: index, leftResult: leftValue, rightResult: rightValue,
        why: `Both sides returned a node, so ${value} is the split point. The search stops here and does not look higher.`,
        compare: { left: { label: 'Left result', value: leftValue }, right: { label: 'Null', value: 'null' }, op: '≠', verdict: 'Neither side is null, so this node is the lowest common ancestor.' },
        message: `Both sides returned a target (${leftValue} and ${rightValue}): ${value} is the lowest common ancestor.` })
      return index
    }
    const returned = left ?? right
    snap({ phase: 'pass-up', activeLine: 7, current: index, returned, leftResult: leftValue, rightResult: rightValue,
      why: `Backtrack: ${returned === null ? 'neither side found a target, so this branch returns null.' : `only one side returned ${root[returned]}, so ${root[returned]} moves up unchanged.`}`,
      message: `Only one side returned a result (${returned === null ? 'null' : root[returned]}), so pass it up.` })
    return returned
  }

  snap({ phase: 'start', activeLine: 1, current: 0,
    why: `We do this step and repeat it on each child until the root returns the lowest common ancestor. The root holds ${root[0]}, so the search begins there.`,
    message: `Start the search at the root (${root[0]}) for ${p} and ${q}.` })
  const answer = search(0)
  if (answer === null) throw new Error('Neither target was found; the input should have been rejected earlier.')
  snap({ phase: 'done', activeLine: 7, current: answer, lca: answer, returned: answer, result: root[answer],
    why: `The search stops here because the root has returned, so every branch has been checked. The lowest common ancestor is ${root[answer]}.`,
    message: `Return ${root[answer]}.` })
  return { input: { root: [...root], p, q }, result: root[answer], frames }
}

export const code = [
  'FUNCTION lowestCommonAncestor(root, p, q)',
  '  IF root = null THEN RETURN null',
  '  IF root = p OR root = q THEN RETURN root',
  '  left ← lowestCommonAncestor(root.left, p, q)',
  '  right ← lowestCommonAncestor(root.right, p, q)',
  '  IF left ≠ null AND right ≠ null THEN RETURN root',
  '  RETURN left if it is not null, otherwise right',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def lowest_common_ancestor(root, p, q):
    if root is None:
        return None
    if root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left is not None and right is not None:
        return root
    return left if left is not None else right`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 7, 2: 8, 3: 10, 4: 12, 5: 13, 6: 14, 7: 16 }
