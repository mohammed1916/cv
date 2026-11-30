// Lowest common ancestor in a binary search tree, traced by walking down from the root.
// The tree is a level-order array (null marks a missing node); node i has children 2i+1 and 2i+2.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin at the root.' },
  { id: 'go-left', label: 'Go left', description: 'Both targets are smaller than this node, so the split point lies in the left subtree.' },
  { id: 'go-right', label: 'Go right', description: 'Both targets are larger than this node, so the split point lies in the right subtree.' },
  { id: 'split', label: 'Split point', description: 'The targets are on different sides (or one equals this node), so this node is the lowest common ancestor.' },
  { id: 'done', label: 'Complete', description: 'Return the split node.' },
]

// Official constraints: 2 <= node count <= 10^5, unique values, p != q, and both p and q exist in the BST.
// Visual limit: the level-order array may have at most 15 entries (four levels) so the tree fits the canvas.
export const VISUAL_MAX_ENTRIES = 15

function isBinarySearchTree(root) {
  const values = []
  const walk = index => {
    if (index >= root.length || root[index] === null) return
    walk(2 * index + 1)
    values.push(root[index])
    walk(2 * index + 2)
  }
  walk(0)
  return values.every((value, i) => i === 0 || values[i - 1] < value)
}

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with a root array, p and q, for example {"root": [4, 2, 6, 1, 3], "p": 1, "q": 3}.')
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
  if (!isBinarySearchTree(root)) throw new Error('The tree must be a binary search tree.')
  if (!present.includes(p)) throw new Error(`p = ${p} is not in the tree.`)
  if (!present.includes(q)) throw new Error(`q = ${q} is not in the tree.`)
  return { root: [...root], p, q }
}

export function buildTrace({ root, p, q }) {
  const frames = []
  const visited = []
  const snap = fields => frames.push({
    visited: [...visited], current: null, lca: null, result: null, pVal: p, qVal: q, ...fields,
  })

  snap({ phase: 'start', activeLine: 2, current: 0, why: `We walk down from the root and repeat: compare both targets with the current node, then go left or right until they split. This stops at the split point. Here we begin at the root, ${root[0]}, with p = ${p} and q = ${q}.`, compare: null, message: `Start at the root (${root[0]}), looking for the split point of ${p} and ${q}.` })

  let current = 0
  let lca = null
  while (current < root.length && root[current] !== null) {
    visited.push(current)
    const value = root[current]
    if (p < value && q < value) {
      snap({ phase: 'go-left', activeLine: 4, current, why: `Both targets are smaller than ${value}, so both live in its left subtree. We move to the left child.`, compare: { left: { label: 'p', value: p }, right: { label: `Node ${value}`, value }, op: '<', verdict: `p is below ${value}, and so is q (${q}), so go left.` }, message: `Both ${p} and ${q} are smaller than ${value}: go left.` })
      current = 2 * current + 1
    } else if (p > value && q > value) {
      snap({ phase: 'go-right', activeLine: 5, current, why: `Both targets are larger than ${value}, so both live in its right subtree. We move to the right child.`, compare: { left: { label: 'p', value: p }, right: { label: `Node ${value}`, value }, op: '>', verdict: `p is above ${value}, and so is q (${q}), so go right.` }, message: `Both ${p} and ${q} are larger than ${value}: go right.` })
      current = 2 * current + 2
    } else {
      lca = current
      const equal = p === value || q === value
      const pSide = p === value ? 'p' : q === value ? 'q' : null
      snap({ phase: 'split', activeLine: 6, current, why: `The loop stops here because the targets no longer fall on the same side of ${value}${equal ? `, since ${pSide} is ${value} itself` : ''}. ${value} is the lowest common ancestor.`, compare: { left: { label: 'p', value: p }, right: { label: `Node ${value}`, value }, op: equal ? '=' : p < value ? '<' : '>', verdict: equal ? `${pSide} is this node, so it is its own ancestor.` : `p and q split around ${value}, so it is the split point.` }, message: `${p} and ${q} split at ${value} (or one of them is ${value}): ${value} is the lowest common ancestor.` })
      break
    }
  }
  if (lca === null) throw new Error('Walked off the tree: p or q is not reachable by BST ordering.')

  snap({ phase: 'done', activeLine: 6, current: lca, lca, result: root[lca], why: `Return ${root[lca]}, the split point found above. Every node on the way down was checked against both targets.`, compare: null, message: `Return ${root[lca]}.` })
  return { input: { root: [...root], p, q }, result: root[lca], frames }
}

export const code = [
  'FUNCTION lowestCommonAncestor(root, p, q)',
  '  node ← root',
  '  WHILE node ≠ null',
  '    IF p.val < node.val AND q.val < node.val THEN node ← node.left',
  '    ELSE IF p.val > node.val AND q.val > node.val THEN node ← node.right',
  '    ELSE RETURN node',
  '  RETURN null',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def lowest_common_ancestor(root, p, q):
    node = root
    while node:
        if p.val < node.val and q.val < node.val:
            node = node.left
        elif p.val > node.val and q.val > node.val:
            node = node.right
        else:
            return node
    return None`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 12, 6: 15, 7: 16 }
