// Find leaves of a binary tree by rounds. A node's round is the height of its subtree counted
// from the bottom: leaves are round 0, and a node is removed in round max(child rounds) + 1.
// Post-order DFS computes these rounds in one pass. Input is a level-order array in heap form:
// the children of index i are 2i+1 and 2i+2, and null marks a missing node.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty list of rounds and call dfs on the root.' },
  { id: 'visit', label: 'Visit node', description: 'Enter a node before its children are processed.' },
  { id: 'null', label: 'Missing child', description: 'A missing child returns height 0, so a real leaf gets round 0.' },
  { id: 'recurse-left', label: 'Left child', description: 'Process the left subtree first.' },
  { id: 'recurse-right', label: 'Right child', description: 'Process the right subtree next.' },
  { id: 'compute-height', label: 'Compute round', description: 'The node’s round is the larger child result, which is the index of its round list.' },
  { id: 'collect', label: 'Collect value', description: 'Create the round list if needed, then add the node value to it.' },
  { id: 'return-height', label: 'Return height', description: 'Return the height of this subtree (round + 1) to the parent.' },
  { id: 'done', label: 'Complete', description: 'Return the groups in round order.' },
]

// Input is JSON: a level-order array of integers and nulls. Official bounds are not verified.
// Children under a missing parent are ignored.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers and null, such as [1,2,3,null,4].')
  }
  if (!Array.isArray(data)) throw new Error('The tree must be a JSON array.')
  data.forEach(value => {
    if (value !== null && !Number.isInteger(value)) throw new Error('Tree values must be integers or null.')
  })
  return [...data]
}

function buildTree(arr) {
  if (arr.length === 0 || arr[0] === null) return null
  const nodes = arr.map((val, id) => (val === null ? null : { id, val, left: null, right: null }))
  nodes.forEach((node, i) => {
    if (!node) return
    if (2 * i + 1 < nodes.length && nodes[2 * i + 1]) node.left = nodes[2 * i + 1]
    if (2 * i + 2 < nodes.length && nodes[2 * i + 2]) node.right = nodes[2 * i + 2]
  })
  return nodes[0]
}

export function buildTrace(arr) {
  const root = buildTree(arr)
  const frames = []
  const groups = []
  const visited = []
  const heights = {}
  const snap = fields => frames.push({
    current: null, round: null, visited: [...visited], heights: { ...heights },
    groups: groups.map(group => [...group]),
    ...fields,
  })

  snap({ phase: 'init', activeLine: 2, message: 'Start: no rounds yet. Call dfs on the root.' })
  if (!root) {
    snap({ phase: 'done', activeLine: 12, message: 'Empty tree: return an empty list.' })
    return { input: arr, result: [], frames }
  }

  function dfs(node) {
    if (!node) {
      snap({ phase: 'null', activeLine: 4, message: 'Missing child: return height 0.' })
      return 0
    }
    snap({ phase: 'visit', activeLine: 3, current: node.id, message: `Visit node ${node.val}.` })
    snap({ phase: 'recurse-left', activeLine: 5, current: node.id, message: `Recurse into the left child of ${node.val}.` })
    const hLeft = dfs(node.left)
    snap({ phase: 'recurse-right', activeLine: 6, current: node.id, message: `Left result ${hLeft}. Recurse into the right child of ${node.val}.` })
    const hRight = dfs(node.right)
    const h = Math.max(hLeft, hRight)
    heights[node.id] = h
    snap({ phase: 'compute-height', activeLine: 7, current: node.id, round: h,
      message: `Node ${node.val}: round = max(${hLeft}, ${hRight}) = ${h}.` })
    if (h === groups.length) {
      groups.push([])
      snap({ phase: 'collect', activeLine: 8, current: node.id, round: h, message: `Round ${h} starts as an empty list.` })
    }
    groups[h].push(node.val)
    visited.push(node.id)
    snap({ phase: 'collect', activeLine: 9, current: node.id, round: h, message: `Add ${node.val} to round ${h}.` })
    snap({ phase: 'return-height', activeLine: 10, current: node.id, round: h, message: `Return height ${h + 1} to the parent.` })
    return h + 1
  }

  snap({ phase: 'visit', activeLine: 11, message: 'Call dfs(root).' })
  dfs(root)
  snap({ phase: 'done', activeLine: 12, message: `Done. ${groups.length} round(s) of leaves.` })
  return { input: arr, result: groups, frames }
}

export const code = [
  'FUNCTION findLeaves(root)',
  '  result ← empty list',
  '  FUNCTION dfs(node)',
  '    IF node is null THEN RETURN 0',
  '    hLeft ← dfs(node.left)',
  '    hRight ← dfs(node.right)',
  '    h ← max(hLeft, hRight)',
  '    IF h = length(result) THEN APPEND an empty list TO result',
  '    APPEND node.val TO result[h]',
  '    RETURN h + 1',
  '  dfs(root)',
  '  RETURN result',
]

export const python = `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def findLeaves(root):
    result = []
    def dfs(node):
        if not node:
            return 0
        h_left = dfs(node.left)
        h_right = dfs(node.right)
        h = max(h_left, h_right)
        if h == len(result):
            result.append([])
        result[h].append(node.val)
        return h + 1
    dfs(root)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 12, 6: 13, 7: 14, 8: 15, 9: 17, 10: 18, 11: 19, 12: 20 }
