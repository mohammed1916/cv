// Depth-first walk that keeps prefix-sum counts for the current root-to-node branch.
// A earlier prefix equal to (running - target) marks one downward path ending here.
export const phases = [
  { id: 'init', label: 'Start', description: 'Build the tree and seed the prefix counts with the empty prefix sum 0.' },
  { id: 'visit', label: 'Enter node', description: 'Add this node value to the running sum of the current branch.' },
  { id: 'count', label: 'Count matches', description: 'Look up how many earlier prefixes equal running sum minus target; each one is a path ending here.' },
  { id: 'add', label: 'Add prefix', description: 'Record the running sum so that descendants can match against it.' },
  { id: 'empty', label: 'Empty child', description: 'An empty child returns at once, so no path is counted there.' },
  { id: 'descend', label: 'Descend', description: 'Visit the left and then the right child with the same running sum.' },
  { id: 'undo', label: 'Remove prefix', description: 'Leaving this node removes its prefix so sibling branches do not see it.' },
  { id: 'complete', label: 'Complete', description: 'Return the total number of downward paths whose sum equals the target.' },
]

// Official constraints (checked against the local statement): up to 1000 nodes,
// node values in [-10^9, 10^9], target in [-1000, 1000]. The input is LeetCode-style
// level order with null for a missing child, and the root is not null.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with "tree" (level-order array, null for missing) and "target".')
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.tree)) throw new Error('The input needs a "tree" array.')
  if (!Number.isInteger(data.target) || data.target < -1000 || data.target > 1000) throw new Error('target must be an integer from -1000 to 1000.')
  if (data.tree.length === 0 || data.tree[0] === null) throw new Error('The tree needs a root value.')
  const nodes = data.tree.filter(value => value !== null)
  if (nodes.length > 1000) throw new Error('The tree allows at most 1000 nodes.')
  for (const value of nodes) {
    if (!Number.isInteger(value) || value < -1000000000 || value > 1000000000) throw new Error('Node values must be integers from -10^9 to 10^9.')
  }
  return { tree: data.tree, target: data.target }
}

// Level-order array -> nodes keyed by array position, so each frame can name a node.
export function buildTree(levels) {
  if (levels.length === 0 || levels[0] === null) return null
  const make = index => (levels[index] === null || levels[index] === undefined ? null : { id: index, val: levels[index], left: null, right: null })
  const root = make(0)
  const queue = [root]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (next < levels.length) {
      node.left = make(next++)
      if (node.left) queue.push(node.left)
    }
    if (next < levels.length) {
      node.right = make(next++)
      if (node.right) queue.push(node.right)
    }
  }
  return root
}

export function buildTrace({ tree, target }) {
  const root = buildTree(tree)
  const frames = []
  const counts = new Map([[0, 1]])
  const path = []
  let answer = 0
  let running = 0
  const snapshot = (fields) => frames.push({
    node: null,
    running,
    matches: 0,
    answer,
    path: [...path],
    counts: [...counts.entries()].map(([sum, count]) => ({ sum, count })),
    ...fields,
  })

  snapshot({ phase: 'init', activeLine: 2,
    why: `We walk the tree depth first and repeat one check at every node until the walk ends. Each prefix sum on the current branch is stored with its count. The empty prefix 0 is stored once, with target ${target}.`,
    message: `Seed prefix counts with {0: 1}; target is ${target}.` })
  snapshot({ phase: 'init', activeLine: 3,
    why: 'No path has been counted yet, so the answer starts at 0.',
    message: 'answer = 0.' })

  function dfs(node, parentSum) {
    if (node === null) {
      snapshot({ phase: 'empty', activeLine: 5, node: null, running: parentSum,
        why: `This child is empty, so the walk stops on this branch and returns. Nothing new can start or end here.`,
        message: 'Empty child: return with nothing counted.' })
      return
    }
    const sum = parentSum + node.val
    running = sum
    path.push(node.id)
    snapshot({ phase: 'visit', activeLine: 6, node: node.id,
      why: `Entering node ${node.id} adds its value ${node.val} to the sum from above, so the running sum of this branch is now ${sum}.`,
      message: `Enter node ${node.id} (value ${node.val}): running sum becomes ${sum}.` })
    const matches = counts.get(sum - target) ?? 0
    answer += matches
    snapshot({ phase: 'count', activeLine: 7, node: node.id, matches,
      compare: { left: { label: 'Earlier prefixes equal to running minus target', value: matches }, right: { label: 'Paths needed', value: 1 }, op: matches > 0 ? '>=' : '<', verdict: matches > 0 ? 'Each one is a path that ends at this node.' : 'No path ends at this node.' },
      why: `We need an earlier prefix equal to ${sum} minus ${target}, which is ${sum - target}. If it was seen on this branch, the stretch between it and here sums to ${target}.`,
      message: matches > 0 ? `${matches} earlier prefix(es) equal ${sum - target}: ${matches} path(s) end here.` : `No earlier prefix equals ${sum - target}.` })
    counts.set(sum, (counts.get(sum) ?? 0) + 1)
    snapshot({ phase: 'add', activeLine: 8, node: node.id, matches,
      why: `Storing prefix ${sum} lets nodes below this one match against it. Its count goes up by one.`,
      message: `Record prefix ${sum}.` })
    snapshot({ phase: 'descend', activeLine: 9, node: node.id, matches,
      why: `Node ${node.id} has its own prefix recorded, so the walk goes into its left child first.`,
      message: `Descend into the left child of ${node.id}.` })
    dfs(node.left, sum)
    running = sum
    snapshot({ phase: 'descend', activeLine: 10, node: node.id, matches,
      why: `The left branch is finished, so the walk comes back to node ${node.id} and goes into its right child with the same sum ${sum}.`,
      message: `Descend into the right child of ${node.id}.` })
    dfs(node.right, sum)
    running = sum
    counts.set(sum, counts.get(sum) - 1)
    if (counts.get(sum) === 0) counts.delete(sum)
    path.pop()
    snapshot({ phase: 'undo', activeLine: 11, node: node.id, matches,
      why: `Backtrack: both children of node ${node.id} are done, so prefix ${sum} is removed. Sibling branches must not see sums from this branch.`,
      message: `Leave node ${node.id}: remove prefix ${sum}.` })
  }

  dfs(root, 0)
  running = 0
  snapshot({ phase: 'complete', activeLine: 13,
    why: `The walk has returned to the root and every branch is done, so the stop point is reached. The answer is ${answer}.`,
    message: `Done: ${answer} downward path(s) sum to ${target}.` })
  return { input: { tree, target }, result: answer, frames }
}

export const code = [
  'FUNCTION pathSum(root, target)',
  '  counts ← {0: 1}   // prefix sums on the current branch',
  '  answer ← 0',
  '  FUNCTION dfs(node, running)',
  '    IF node is empty THEN RETURN',
  '    running ← running + node.value',
  '    answer ← answer + counts[running - target]',
  '    counts[running] ← counts[running] + 1',
  '    dfs(node.left, running)',
  '    dfs(node.right, running)',
  '    counts[running] ← counts[running] - 1',
  '  dfs(root, 0)',
  '  RETURN answer',
]

export const python = `def path_sum(root, target):
    counts = {0: 1}
    answer = 0
    def dfs(node, running):
        nonlocal answer
        if node is None:
            return
        running += node.val
        answer += counts.get(running - target, 0)
        counts[running] = counts.get(running, 0) + 1
        dfs(node.left, running)
        dfs(node.right, running)
        counts[running] -= 1
    dfs(root, 0)
    return answer`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15 }
