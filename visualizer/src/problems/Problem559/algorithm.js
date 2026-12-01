// Depth-first recursion: a node's depth is one more than the deepest of its child subtrees.
// An empty tree has depth 0.
export const phases = [
  { id: 'check', label: 'Empty check', description: 'Test whether the current node exists; an empty tree has depth 0.' },
  { id: 'loop', label: 'Visit children', description: 'Start the loop over the children of the current node.' },
  { id: 'recurse', label: 'Recurse', description: 'Compute the depth of one child subtree.' },
  { id: 'compare', label: 'Keep best', description: 'Keep the largest child depth seen so far.' },
  { id: 'return', label: 'Return', description: 'Return one more than the best child depth.' },
  { id: 'done', label: 'Complete', description: 'The root call has returned the maximum depth.' },
]

// Official constraints (checked against the local reference): at most 10000 nodes, depth at most 1000.
const NODE_LIMIT = 10000
const DEPTH_LIMIT = 1000
// Visual limit: the step view draws every node and copies the returned depths into each frame.
export const VISUAL_NODE_LIMIT = 60

// Level-order serialization: the root comes first, then each node's child group, and every
// group starts with a null separator. Trailing nulls are allowed.
export function buildTree(tokens) {
  if (tokens.length === 0) return null
  const nodes = [{ id: 0, val: tokens[0], depth: 1, parent: null, children: [] }]
  let pos = 1
  for (let next = 0; next < nodes.length; next++) {
    const node = nodes[next]
    if (pos < tokens.length && tokens[pos] === null) pos++
    while (pos < tokens.length && tokens[pos] !== null) {
      const child = { id: nodes.length, val: tokens[pos], depth: node.depth + 1, parent: node.id, children: [] }
      node.children.push(child.id)
      nodes.push(child)
      pos++
    }
  }
  while (pos < tokens.length && tokens[pos] === null) pos++
  if (pos < tokens.length) throw new Error(`Unexpected value at position ${pos}; check the null separators between child groups.`)
  return { nodes, count: nodes.length, height: Math.max(...nodes.map(node => node.depth)) }
}

export function parseInput(text) {
  let tokens
  try {
    const source = String(text ?? '').trim()
    tokens = source === '' ? [] : JSON.parse(source)
  } catch {
    throw new Error('Input must be a JSON array in level-order form, such as [1,null,2,3].')
  }
  if (!Array.isArray(tokens)) throw new Error('Input must be a JSON array.')
  if (tokens.length > 0 && tokens[0] === null) throw new Error('The root value cannot be null.')
  if (!tokens.every(token => token === null || Number.isInteger(token))) throw new Error('Node values must be integers; null marks a group boundary.')
  const tree = buildTree(tokens)
  if (tree && tree.count > NODE_LIMIT) throw new Error(`The official limit is at most ${NODE_LIMIT} nodes.`)
  if (tree && tree.height > DEPTH_LIMIT) throw new Error(`The official limit is a depth of at most ${DEPTH_LIMIT}.`)
  if (tree && tree.count > VISUAL_NODE_LIMIT) throw new Error(`Visual limit: the step view shows at most ${VISUAL_NODE_LIMIT} nodes.`)
  return tokens
}

export function buildTrace(tokens) {
  const frames = []
  const tree = buildTree(tokens)
  const returned = []  // [nodeId, depth] pairs in the order calls return
  const calls = []     // node ids on the active call stack
  const snap = fields => frames.push({ ...fields, calls: calls.map(id => tree.nodes[id].val), returned: [...returned] })

  if (!tree) {
    snap({ phase: 'check', activeLine: 2, node: null, child: null, best: null, depth: null,
      why: 'The function first asks whether the node exists. There is no root, so there is nothing to descend into and the depth is the base case 0.',
      message: 'The root is empty, so the depth is 0.' })
    snap({ phase: 'return', activeLine: 3, node: null, child: null, best: null, depth: 0,
      why: 'Returning 0 here is the stop condition for the empty tree. No loop runs and no recursion happens.',
      message: 'Return 0 for the empty tree.' })
    snap({ phase: 'done', activeLine: 3, node: null, child: null, best: null, depth: 0,
      why: 'The stop condition was met at the root, so the whole computation ends with depth 0.',
      message: 'Done. Maximum depth is 0.' })
    return { input: tokens, result: 0, frames, nodes: [] }
  }

  const { nodes } = tree
  function visit(id) {
    const node = nodes[id]
    calls.push(id)
    snap({ phase: 'check', activeLine: 2, node: id, child: null, best: null, depth: null,
      why: `We enter node ${node.val}. It exists, so it counts as one level, and its depth is at least 1 before we look at its children.`,
      message: `Enter node ${node.val}. It exists, so its depth is at least 1.` })
    let best = 0
    snap({ phase: 'loop', activeLine: 5, node: id, child: null, best, depth: null,
      why: node.children.length === 0
        ? `${node.val} has no children, so the loop has nothing to visit. The loop stops immediately with best = 0.`
        : `${node.val} has ${node.children.length} child(ren). We will visit each one, recurse, and keep the largest depth found, starting from best = 0.`,
      message: node.children.length === 0
        ? `${node.val} has no children, so the loop body never runs.`
        : `Start the loop over ${node.children.length} child(ren) of ${node.val}.` })
    for (const childId of node.children) {
      snap({ phase: 'recurse', activeLine: 6, node: id, child: childId, best, depth: null,
        why: `We descend into child ${nodes[childId].val} and ask it for its own depth. Its answer will tell us how deep the subtree below ${node.val} goes.`,
        message: `Recurse into child ${nodes[childId].val}.` })
      const childDepth = visit(childId)
      best = Math.max(best, childDepth)
      snap({ phase: 'compare', activeLine: 7, node: id, child: childId, best, depth: null, childDepth,
        why: `The child returned depth ${childDepth}. We compare it with the best so far and keep the larger value, so best is now ${best}.`,
        compare: { left: { label: 'Child depth', value: childDepth }, right: { label: 'Best so far', value: best }, op: '<=', verdict: 'Best is at least the child depth, so keep it.' },
        message: `Child ${nodes[childId].val} has depth ${childDepth}; best is now ${best}.` })
    }
    const depth = 1 + best
    returned.push([id, depth])
    snap({ phase: 'return', activeLine: 8, node: id, child: null, best, depth,
      why: `The loop is finished, so we backtrack from ${node.val}. Its depth is one more than the deepest child, giving 1 + ${best} = ${depth}, which is returned to the caller.`,
      message: `Return 1 + ${best} = ${depth} from ${node.val}.` })
    calls.pop()
    return depth
  }

  const rootDepth = visit(0)
  snap({ phase: 'done', activeLine: 8, node: null, child: null, best: null, depth: rootDepth,
    why: `The root call has returned, and every branch has been explored and backtracked. The longest root-to-leaf path has ${rootDepth} node(s).`,
    message: `Done. Maximum depth is ${rootDepth}.` })
  return { input: tokens, result: rootDepth, frames, nodes }
}

export const code = [
  'FUNCTION maxDepth(root)',
  '  IF root is empty THEN',
  '    RETURN 0',
  '  best ← 0',
  '  FOR EACH child IN root.children',
  '    childDepth ← maxDepth(child)',
  '    best ← MAX(best, childDepth)',
  '  RETURN 1 + best',
]

// The maxDepth function occupies Python lines 1 to 8, so pseudocode line n maps to Python line n.
export const python = `def max_depth(root):
    if root is None:
        return 0
    best = 0
    for child in root.children:
        child_depth = max_depth(child)
        best = max(best, child_depth)
    return 1 + best

class Node:
    def __init__(self, val):
        self.val = val
        self.children = []

def build_tree(tokens):
    if not tokens:
        return None
    root = Node(tokens[0])
    queue = [root]
    pos = 1
    index = 0
    while index < len(queue):
        node = queue[index]
        index += 1
        if pos < len(tokens) and tokens[pos] is None:
            pos += 1
        while pos < len(tokens) and tokens[pos] is not None:
            child = Node(tokens[pos])
            node.children.append(child)
            queue.append(child)
            pos += 1
    return root

def solve(tokens):
    return max_depth(build_tree(tokens))`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
