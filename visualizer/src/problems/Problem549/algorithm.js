// Post-order DFS. For each node, inc is the longest chain that starts at the node and goes down
// with values rising by 1 per step; dec is the same with values falling by 1.
// A path that bends at a node (up one branch, down another) is inc/dec of the two arms joined at the node:
// one arm falls toward the node and the other rises away from it, or the reverse.
//
// Definition used (from the problem's wording, checked only against the local draft, which is pending):
// a consecutive path has every step +1, or every step -1, read in one direction, and never revisits a node.
// Bounds are NOT verified against the local statement archive. The solver accepts any size;
// the trace is limited to VISUAL_LIMIT nodes for display.

export const VISUAL_LIMIT = 15

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the depth-first walk from the root. best is 0.' },
  { id: 'enter', label: 'Visit node', description: 'Visit a node. An empty child contributes lengths of 0.' },
  { id: 'chain', label: 'Chains down', description: 'Combine the children into the rising and falling chains that start at this node.' },
  { id: 'pair', label: 'Bend at node', description: 'Join two different children through this node into one path, one arm rising and one falling.' },
  { id: 'done', label: 'Complete', description: 'Return the largest number of nodes on any consecutive path.' },
]

// Level-order input with null for missing children, e.g. [5,4,6,3,8,7,2,2,null,null,null,null,8].
export function parseInput(text) {
  let tokens
  try {
    tokens = JSON.parse(`[${String(text ?? '').trim().replace(/^\[|\]$/g, '')}]`)
  } catch {
    throw new Error('Enter the tree in level order as JSON, e.g. [5,4,6,3,null,7].')
  }
  if (tokens.length === 0 || tokens[0] === null) throw new Error('The tree needs a root value.')
  if (tokens.some(token => token !== null && !Number.isInteger(token))) throw new Error('Node values must be whole numbers.')
  const nodes = []
  const make = value => { nodes.push({ val: value, left: null, right: null }); return nodes.length - 1 }
  const root = make(tokens[0])
  const queue = [root]
  let next = 1
  for (let q = 0; q < queue.length && next < tokens.length; q++) {
    const id = queue[q]
    for (const side of ['left', 'right']) {
      if (next >= tokens.length) break
      const token = tokens[next++]
      if (token === null) continue
      const child = make(token)
      nodes[id][side] = child
      queue.push(child)
    }
  }
  return { nodes, root }
}

// Unrestricted solver. walk() is shared by the solver and the trace, so both use one recurrence.
export function solveLongestConsecutive(tree) {
  return walk(tree, null).best
}

function walk(tree, emit) {
  const { nodes, root } = tree
  const known = {}
  let best = 0
  const note = fields => { if (emit) emit({ ...fields, known: { ...known }, best }) }

  const dfs = id => {
    if (id === null) return { inc: 0, dec: 0 }
    const { val, left, right } = nodes[id]
    note({ phase: 'enter', activeLine: 4, node: id, pair: null,
      why: `The depth-first walk reaches node ${id} with value ${val}. Its children are handled first, because a chain through this node depends on their results.`,
      message: `Visit node ${id} (value ${val}).` })
    const kids = []
    for (const child of [left, right]) {
      if (child === null) continue
      const r = dfs(child)
      kids.push({ id: child, val: nodes[child].val, inc: r.inc, dec: r.dec })
    }
    const inc = 1 + Math.max(0, ...kids.filter(kid => kid.val === val + 1).map(kid => kid.inc))
    const dec = 1 + Math.max(0, ...kids.filter(kid => kid.val === val - 1).map(kid => kid.dec))
    known[id] = { inc, dec }
    best = Math.max(best, inc, dec)
    note({ phase: 'chain', activeLine: 6, node: id, pair: null,
      why: `Node ${id} (value ${val}) gathers its children. The longest rising chain going down from it is ${inc}, and the falling chain is ${dec}. Both count this node.`,
      compare: { left: { label: 'Rising chain', value: inc }, right: { label: 'Falling chain', value: dec }, op: inc >= dec ? '>=' : '<', verdict: inc >= dec ? `Rising is at least falling, so ${inc} is the longer arm.` : `Falling is longer, so ${dec} is the longer arm.` },
      message: `Node ${id}: rising chain down ${inc}, falling chain down ${dec}.` })

    for (let a = 0; a < kids.length; a++) {
      for (let b = 0; b < kids.length; b++) {
        if (a === b) continue
        const A = kids[a]
        const B = kids[b]
        const decA = A.val === val - 1 ? A.dec : 0
        const incA = A.val === val + 1 ? A.inc : 0
        const decB = B.val === val - 1 ? B.dec : 0
        const incB = B.val === val + 1 ? B.inc : 0
        const through = Math.max(1 + decA + incB, 1 + incA + decB)
        const beforePair = best
        best = Math.max(best, through)
        note({ phase: 'pair', activeLine: 9, node: id, pair: [A.id, B.id], candidate: through,
          why: `A path can bend at node ${id}: one arm falls into it and the other rises out of it. Joining children ${A.id} and ${B.id} through ${id} gives ${through} nodes, counting ${id} once.`,
          compare: { left: { label: 'Through this node', value: through }, right: { label: 'Best before', value: beforePair }, op: through > beforePair ? '>' : '<=', verdict: through > beforePair ? 'Longer, so it becomes the best.' : 'Not longer, so the best stays.' },
          message: `Through node ${id} joining ${A.id} and ${B.id}: ${through} nodes.` })
      }
    }
    return { inc, dec }
  }

  note({ phase: 'init', activeLine: 2, node: null, pair: null,
    why: `We do this step and repeat it on every node, in post-order, until the whole tree has its chains, then take the best path. The tree has ${nodes.length} nodes and the best so far is 0.`,
    message: `${nodes.length} nodes. Best so far 0.` })
  dfs(root)
  note({ phase: 'done', activeLine: 12, node: null, pair: null,
    why: `The loop over the tree stops here because the depth-first walk has returned from the root, so every node has been visited. The longest consecutive path has ${best} nodes.`,
    message: `Done. Longest consecutive path: ${best} nodes.` })
  return { best }
}

export function buildTrace(tree) {
  if (tree.nodes.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit: ${VISUAL_LIMIT} nodes at most. The solver itself has no such limit.`)
  }
  const frames = []
  walk(tree, fields => frames.push({ ...fields, tree: tree.nodes.map(node => ({ ...node })), root: tree.root }))
  const result = frames.at(-1).best
  return { input: tree, result, frames }
}

export const code = [
  'FUNCTION longestConsecutive(root)',
  '  best ← 0',
  '  FUNCTION dfs(node) RETURNS (inc, dec)',
  '    IF node is empty THEN RETURN (0, 0)',
  '    FOR each non-empty child c: (inc_c, dec_c) ← dfs(c)',
  '    inc ← 1 + largest inc_c over children with value node + 1',
  '    dec ← 1 + largest dec_c over children with value node - 1',
  '    best ← max(best, inc, dec)',
  '    FOR EACH ordered pair (a, b) of different children',
  '      best ← max(best, 1 + dec_a + inc_b, 1 + inc_a + dec_b)',
  '    RETURN (inc, dec)',
  '  dfs(root)',
  '  RETURN best',
]

export const python = `def longest_consecutive(root):
    best = 0
    def dfs(node):
        nonlocal best
        if node is None:
            return 0, 0
        kids = []
        for child in (node.left, node.right):
            if child is not None:
                inc, dec = dfs(child)
                kids.append((child.val, inc, dec))
        inc = 1 + max([i for v, i, d in kids if v == node.val + 1], default=0)
        dec = 1 + max([d for v, i, d in kids if v == node.val - 1], default=0)
        best = max(best, inc, dec)
        for a in range(len(kids)):
            for b in range(len(kids)):
                if a != b:
                    va, ia, da = kids[a]
                    vb, ib, db = kids[b]
                    dec_a = da if va == node.val - 1 else 0
                    inc_a = ia if va == node.val + 1 else 0
                    dec_b = db if vb == node.val - 1 else 0
                    inc_b = ib if vb == node.val + 1 else 0
                    best = max(best, 1 + dec_a + inc_b, 1 + inc_a + dec_b)
        return inc, dec
    dfs(root)
    return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 10, 6: 12, 7: 14, 8: 15, 9: 24, 10: 25, 11: 26, 12: 27 }
