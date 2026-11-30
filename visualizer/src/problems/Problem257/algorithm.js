// Binary tree paths: depth-first search that keeps the current path and records each leaf.
// Input convention (this visualizer's, not necessarily the judge's encoding): a heap-slot array where
// the children of slot i sit at 2i+1 and 2i+2, and null marks an absent node.
// Official node count (1..100) and value range (-100..100) are checked against the local statement.

export const MAX_VISUAL_SLOTS = 127 // Visual limit only: keeps the tree within six levels on the canvas.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the empty paths list and start the search at the root.' },
  { id: 'visit', label: 'Visit node', description: 'Append this node value to the current path.' },
  { id: 'leaf', label: 'Leaf', description: 'A leaf completes a root-to-leaf path, so save it.' },
  { id: 'branch', label: 'Internal node', description: 'This node has at least one child, so explore the children.' },
  { id: 'no-left', label: 'No left child', description: 'The left child is absent, so skip it.' },
  { id: 'no-right', label: 'No right child', description: 'The right child is absent, so skip it.' },
  { id: 'backtrack', label: 'Backtrack', description: 'Remove this node from the path and return to its parent.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded path.' },
]

// Builds linked nodes from heap-slot values. Children of an absent slot are unreachable and ignored.
export function buildHeapTree(values) {
  const nodes = values.map((val, id) => (val === null ? null : { id, val, left: null, right: null }))
  nodes.forEach((node, id) => {
    if (!node) return
    const leftSlot = 2 * id + 1
    const rightSlot = 2 * id + 2
    if (leftSlot < nodes.length && nodes[leftSlot]) node.left = nodes[leftSlot]
    if (rightSlot < nodes.length && nodes[rightSlot]) node.right = nodes[rightSlot]
  })
  return nodes[0] ?? null
}

function countReachable(root) {
  let count = 0
  const stack = root ? [root] : []
  while (stack.length) {
    const node = stack.pop()
    count += 1
    if (node.left) stack.push(node.left)
    if (node.right) stack.push(node.right)
  }
  return count
}

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array in heap-slot form, for example [1,2,3,null,5].')
  }
  if (!Array.isArray(values)) throw new Error('The tree must be a JSON array.')
  // The empty array is kept as the old "Empty tree" boundary preset. It is outside the official 1..100 node range.
  if (values.length === 0) return values
  if (values[0] === null) throw new Error('The tree needs a root value: slot 0 cannot be null.')
  for (const value of values) {
    if (value === null) continue
    if (!Number.isInteger(value)) throw new Error('Node values must be integers or null.')
    if (value < -100 || value > 100) throw new Error('Node values must be between -100 and 100.')
  }
  const nodes = countReachable(buildHeapTree(values))
  if (nodes > 100) throw new Error('The problem allows at most 100 nodes.')
  if (values.length > MAX_VISUAL_SLOTS) throw new Error(`Visual limit: at most ${MAX_VISUAL_SLOTS} array slots so the tree fits the canvas. The solver itself has no cap.`)
  return values
}

export function buildTrace(values) {
  const root = buildHeapTree(values)
  const frames = []
  const paths = []
  const pathStack = []
  const onPath = new Set()
  const snap = fields => frames.push({
    activeId: -1, message: '', pathStack: [...pathStack], completed: [...paths], onPath: [...onPath], ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: 'We walk down from the root and repeat the same step for each node until every branch is searched and every root-to-leaf path is saved. Right now the paths list is empty and the path is empty.', message: 'Initialize the paths list. Start the search at the root.' })

  const dfs = node => {
    pathStack.push(node.val)
    onPath.add(node.id)
    snap({ phase: 'visit', activeLine: 5, activeId: node.id, why: `Entering ${node.val} adds it to the path. The path now holds ${pathStack.length} value${pathStack.length === 1 ? '' : 's'}, the chain from the root down to this node.`, message: `Visit ${node.val}. Current path: [${pathStack.join(', ')}].` })
    if (!node.left && !node.right) {
      const text = pathStack.join('->')
      paths.push(text)
      snap({ phase: 'leaf', activeLine: 7, activeId: node.id, why: `${node.val} has no children, so the path from the root to here is complete. It is saved as "${text}".`, message: `Leaf reached. Save "${text}".` })
    } else {
      snap({ phase: 'branch', activeLine: 8, activeId: node.id, why: `${node.val} has at least one child, so its path is not finished. Each existing child is searched in turn, left first, with ${node.val} still on the path.`, message: 'Internal node. Explore its children.' })
      if (node.left) dfs(node.left)
      else snap({ phase: 'no-left', activeLine: 9, activeId: node.id, why: `${node.val} has no left child, so there is no left branch to search and the code moves on.`, message: 'No left child. Skip it.' })
      if (node.right) dfs(node.right)
      else snap({ phase: 'no-right', activeLine: 10, activeId: node.id, why: `${node.val} has no right child, so there is no right branch to search and the code moves on.`, message: 'No right child. Skip it.' })
    }
    onPath.delete(node.id)
    pathStack.pop()
    snap({ phase: 'backtrack', activeLine: 11, activeId: node.id, why: `Every branch under ${node.val} has been searched, so the search stops here and ${node.val} leaves the path. The caller continues with the path it had before this node was entered.`, message: `Backtrack from ${node.val}. Current path: [${pathStack.join(', ')}].` })
  }

  if (root) dfs(root)
  snap({ phase: 'done', activeLine: 13, why: `The loop stops here because every node has been visited and every leaf path saved. ${paths.length} path${paths.length === 1 ? '' : 's'} is returned.`, message: `Done. ${paths.length} path(s) found.` })
  return { input: values, result: [...paths], tree: { root }, frames }
}

export const code = [
  'FUNCTION binaryTreePaths(root)',
  '  paths ← empty list',
  '  FUNCTION dfs(node, path)',
  '    IF node is empty THEN RETURN',
  '    APPEND node.val TO path',
  '    IF node has no children THEN',
  '      ADD join(path, "->") TO paths',
  '    ELSE',
  '      IF node has a left child THEN dfs(left, path)',
  '      IF node has a right child THEN dfs(right, path)',
  '    REMOVE the last value FROM path',
  '  dfs(root, empty path)',
  '  RETURN paths',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def binary_tree_paths(root):
    paths = []
    def dfs(node, path):
        if node is None:
            return
        path.append(str(node.val))
        if node.left is None and node.right is None:
            paths.append('->'.join(path))
        else:
            if node.left is not None:
                dfs(node.left, path)
            if node.right is not None:
                dfs(node.right, path)
        path.pop()
    dfs(root, [])
    return paths`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 12, 6: 13, 7: 14, 8: 15, 9: 16, 10: 18, 11: 20, 12: 21, 13: 22 }
