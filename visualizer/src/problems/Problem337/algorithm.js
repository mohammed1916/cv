// House Robber III: a postorder DFS returns (rob, skip) for each subtree. rob takes the node and must skip
// both children. skip leaves the node and takes the best of each child's outcome.

// Visual limit (not a solver limit): the workspace accepts at most this many level-order entries.
// Official bounds (node count, value range) were not verified against a local source.
export const VISUAL_ENTRIES = 31

export const phases = [
  { id: 'init', label: 'Start', description: 'Run a postorder DFS from the root. Each node returns a pair (rob, skip).' },
  { id: 'enter', label: 'Enter node', description: 'Descend into a node. Its children are evaluated before it is decided.' },
  { id: 'base', label: 'Empty child', description: 'An empty child returns (0, 0): nothing to rob and nothing to skip.' },
  { id: 'compute', label: 'Combine', description: 'Combine the children pairs into this node pair.' },
  { id: 'done', label: 'Complete', description: 'The answer is the larger of the root pair.' },
]

// Accepts a JSON level-order array with null for missing children, e.g. [3,2,3,null,3,null,1].
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch (error) {
    throw new Error(`Input must be a JSON array: ${error.message}`)
  }
  if (!Array.isArray(value)) throw new Error('Input must be a JSON array of integers and null.')
  if (value.length === 0 || value[0] === null) throw new Error('The first entry must be the root value.')
  if (!value.every(v => v === null || (Number.isInteger(v) && v >= 0))) throw new Error('Each entry must be a non-negative integer or null.')
  if (value.length > VISUAL_ENTRIES) throw new Error(`Visual limit: at most ${VISUAL_ENTRIES} entries in this view.`)
  return value
}

// Level-order (LeetCode) construction: each non-null node consumes the next two entries as children.
// Node ids are the entry indices, so frames and the scene refer to the same positions.
export function buildTree(values) {
  if (values.length === 0 || values[0] === null) return null
  const root = { id: 0, val: values[0], left: null, right: null }
  const queue = [root]
  let next = 1
  for (let head = 0; head < queue.length && next < values.length; head++) {
    const node = queue[head]
    if (next < values.length && values[next] !== null) {
      node.left = { id: next, val: values[next], left: null, right: null }
      queue.push(node.left)
    }
    next++
    if (next < values.length && values[next] !== null) {
      node.right = { id: next, val: values[next], left: null, right: null }
      queue.push(node.right)
    }
    next++
  }
  return root
}

// Solver logic, not limited by the visual range.
export function robTree(values) {
  const root = buildTree(values)
  const dfs = node => {
    if (!node) return { rob: 0, skip: 0 }
    const left = dfs(node.left)
    const right = dfs(node.right)
    return { rob: node.val + left.skip + right.skip, skip: Math.max(left.rob, left.skip) + Math.max(right.rob, right.skip) }
  }
  if (!root) return 0
  const top = dfs(root)
  return Math.max(top.rob, top.skip)
}

export function buildTrace(values) {
  const root = buildTree(values)
  const frames = []
  const dp = {}
  const snapshot = () => ({ ...dp })
  const push = fields => frames.push({ dp: snapshot(), answer: null, robbed: [], nodeId: null, ...fields })

  push({ phase: 'init', activeLine: 1, why: 'A node can be robbed, which forces its children to be skipped, or skipped, which frees each child to choose. The DFS works out both options from the bottom up.', message: root
    ? 'Run a postorder DFS from the root. Each node returns a pair (rob, skip).'
    : 'The tree is empty, so the answer is 0.' })

  const dfs = node => {
    if (!node) {
      push({ phase: 'base', nodeId: null, activeLine: 3, why: 'An empty child has nothing to rob or skip, so it contributes zero to its parent.', message: 'Empty child: return (0, 0).' })
      return { rob: 0, skip: 0 }
    }
    push({ phase: 'enter', nodeId: node.id, activeLine: 4, why: `Node ${node.val} cannot choose until both children report their (rob, skip) pairs, so the DFS goes down into them first.`, message: `Enter node ${node.val} (entry ${node.id}). Evaluate both children first.` })
    const left = dfs(node.left)
    const right = dfs(node.right)
    const rob = node.val + left.skip + right.skip
    const skip = Math.max(left.rob, left.skip) + Math.max(right.rob, right.skip)
    dp[node.id] = { rob, skip }
    push({ phase: 'compute', nodeId: node.id, activeLine: 6, why: `Node ${node.val} takes its own value plus the children's skip values, or skips and takes the better child option. Those two numbers are its pair.`, compare: { left: { label: 'Rob here', value: rob }, right: { label: 'Skip here', value: skip }, op: rob >= skip ? '>=' : '<', verdict: rob >= skip ? 'Robbing this node is at least as good here.' : 'Skipping this node is better here.' },
      message: `Node ${node.val}: rob = ${node.val} + ${left.skip} + ${right.skip} = ${rob}; skip = max(${left.rob}, ${left.skip}) + max(${right.rob}, ${right.skip}) = ${skip}.` })
    return { rob, skip }
  }

  if (!root) {
    push({ phase: 'done', activeLine: 8, answer: 0, why: 'The tree is empty, so there is no node to rob and the answer is zero.', message: 'Done. The answer is 0.' })
    return { input: values, result: 0, frames }
  }

  const top = dfs(root)
  const answer = Math.max(top.rob, top.skip)

  // Reconstruct one optimal set of robbed nodes from the stored pairs.
  const robbed = []
  const choose = (node, mustSkip) => {
    if (!node) return
    const pair = dp[node.id]
    const take = !mustSkip && pair.rob >= pair.skip
    if (take) robbed.push(node.id)
    choose(node.left, take)
    choose(node.right, take)
  }
  choose(root, false)

  push({ phase: 'done', nodeId: null, answer, robbed: [...robbed], activeLine: 8, why: 'The loop stops here because the root has been decided. The answer is the larger root option, and the highlighted nodes are one choice that reaches it.', compare: { left: { label: 'Root rob', value: top.rob }, right: { label: 'Root skip', value: top.skip }, op: top.rob >= top.skip ? '>=' : '<', verdict: top.rob >= top.skip ? 'Robbing the root wins.' : 'Skipping the root wins.' },
    message: `Answer = max(rob=${top.rob}, skip=${top.skip}) = ${answer}. Robbed nodes are highlighted.` })
  return { input: values, result: answer, frames }
}

export const code = [
  'FUNCTION rob(root)',
  '  FUNCTION dfs(node) RETURNS (robHere, skipHere)',
  '    IF node is empty THEN RETURN (0, 0)',
  '    left ← dfs(node.left); right ← dfs(node.right)',
  '    robHere ← node.val + left.skip + right.skip',
  '    skipHere ← max(left.rob, left.skip) + max(right.rob, right.skip)',
  '    RETURN (robHere, skipHere)',
  '  RETURN max(dfs(root))',
]

export const python = `def rob(root):
    def dfs(node):
        if not node:
            return (0, 0)
        left = dfs(node.left)
        right = dfs(node.right)
        rob_here = node.val + left[1] + right[1]
        skip_here = max(left) + max(right)
        return (rob_here, skip_here)
    return max(dfs(root))`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10 }
