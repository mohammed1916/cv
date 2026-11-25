// Depth-first walk from the root. A child extends the current run only when its value is exactly
// the parent's value plus one; any other child starts a new run of length 1.
import { fromLevelOrder, parseTreeInput, toLevelOrder } from '../../components/shared/binaryTree.js'

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with best = 0. The walk begins at the root with a run of length 1.' },
  { id: 'visit', label: 'Visit', description: 'Record the run length at this node and update the best length.' },
  { id: 'extend', label: 'Extend run', description: 'The child equals parent + 1, so its run grows by one.' },
  { id: 'restart', label: 'Restart run', description: 'The child is not parent + 1, so its run starts again at length 1.' },
  { id: 'done', label: 'Complete', description: 'Return the best run length found anywhere in the tree.' },
]

// Input: LeetCode-style level order with null for missing children. The empty tree gives 0.
export function parseInput(text) {
  return toLevelOrder(parseTreeInput(text))
}

export function buildTrace(values) {
  const root = fromLevelOrder(values)
  const frames = []
  const runs = {}
  let best = 0
  const snap = fields => ({
    runs: { ...runs },
    best,
    current: null,
    parent: null,
    length: null,
    ...fields,
  })

  frames.push(snap({ phase: 'init', activeLine: 2, message: 'Best starts at 0.' }))

  const dfs = (node, path, length) => {
    runs[path] = length
    best = Math.max(best, length)
    frames.push(snap({ phase: 'visit', activeLine: 4, current: path, length, message: `Node ${node.val} has a run of ${length}. Best is ${best}.` }))
    for (const [side, child] of [['L', node.left], ['R', node.right]]) {
      if (!child) continue
      const childPath = path + side
      if (child.val === node.val + 1) {
        frames.push(snap({ phase: 'extend', activeLine: 6, current: childPath, parent: path, length: length + 1,
          message: `${child.val} is ${node.val} + 1, so the run grows to ${length + 1}.` }))
        dfs(child, childPath, length + 1)
      } else {
        frames.push(snap({ phase: 'restart', activeLine: 7, current: childPath, parent: path, length: 1,
          message: `${child.val} is not ${node.val} + 1, so its run restarts at 1.` }))
        dfs(child, childPath, 1)
      }
    }
  }

  if (root) dfs(root, '', 1)
  frames.push(snap({ phase: 'done', activeLine: 9, message: `Done. Longest consecutive chain has ${best} node${best === 1 ? '' : 's'}.` }))
  return { input: toLevelOrder(root), result: best, frames }
}

export const code = [
  'FUNCTION longestConsecutive(root)',
  '  best ← 0',
  '  FUNCTION dfs(node, length)',
  '    best ← max(best, length)',
  '    FOR EACH child IN [node.left, node.right] THAT EXISTS',
  '      IF child.val = node.val + 1 THEN dfs(child, length + 1)',
  '      ELSE dfs(child, 1)',
  '  IF root exists THEN dfs(root, 1)',
  '  RETURN best',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def longest_consecutive(root):
    best = 0
    def dfs(node, length):
        nonlocal best
        best = max(best, length)
        for child in (node.left, node.right):
            if child is None:
                continue
            if child.val == node.val + 1:
                dfs(child, length + 1)
            else:
                dfs(child, 1)
    if root is not None:
        dfs(root, 1)
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 11, 5: 12, 6: 15, 7: 17, 8: 19, 9: 21 }
