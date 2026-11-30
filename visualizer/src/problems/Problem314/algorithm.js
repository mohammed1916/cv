// Breadth-first search carrying each node's column. Column −1 is the left of the root, +1 the right.
// BFS visits nodes top to bottom and left to right within each level, so each column fills in order.

export const phases = [
  { id: 'init', label: 'Start', description: 'Queue the root at column 0. Columns are empty.' },
  { id: 'visit', label: 'Visit node', description: 'Dequeue a node and append its value to the column it sits in.' },
  { id: 'enqueue', label: 'Queue child', description: 'Queue a child one column to the left (−1) or right (+1) of its parent.' },
  { id: 'done', label: 'Read columns', description: 'Read the columns from leftmost to rightmost.' },
]

// Official constraints (not verified against local-reference raw: the local file holds a different problem): up to 100 nodes, values −100..100.
// Visual limit (labelled): the view shows up to 31 entries in the level-order array.
// Input is LeetCode-style level order: each non-null node consumes the next two entries as its left and right children,
// so a null entry does not occupy a heap position.
export function buildNodes(tokens) {
  if (!Array.isArray(tokens)) throw new Error('tree must be an array in level order.')
  if (tokens.length === 0 || tokens[0] === null) return { root: null, nodes: [] }
  const nodes = []
  const make = value => {
    const node = { id: nodes.length, val: value, left: null, right: null }
    nodes.push(node)
    return node
  }
  const root = make(tokens[0])
  const queue = [root]
  let head = 0
  let index = 1
  while (head < queue.length && index < tokens.length) {
    const node = queue[head++]
    if (index < tokens.length && tokens[index] !== null) { node.left = make(tokens[index]); queue.push(node.left) }
    index++
    if (index < tokens.length && tokens[index] !== null) { node.right = make(tokens[index]); queue.push(node.right) }
    index++
  }
  if (index < tokens.length) throw new Error('The level-order array has values that no node can reach.')
  return { root, nodes }
}

export function parseInput(text) {
  let data
  try {
    data = typeof text === 'string' ? JSON.parse(text) : text
  } catch {
    throw new Error('Use level-order input: { "tree": [3, 9, 20, null, null, 15, 7] }.')
  }
  if (!data || !Array.isArray(data.tree)) throw new Error('Use level-order input: { "tree": [3, 9, 20, null, null, 15, 7] }.')
  if (!data.tree.every(v => v === null || (Number.isInteger(v) && v >= -100 && v <= 100))) throw new Error('Node values must be integers from −100 to 100, or null.')
  if (data.tree.length > 31) throw new Error('Visual limit: this view shows up to 31 entries in the level-order array.')
  buildNodes(data.tree) // throws on malformed level order
  return { tree: [...data.tree] }
}

export function buildTrace({ tree }) {
  const { root, nodes } = buildNodes(tree)
  const frames = []
  const columns = {}
  const visited = []
  const layout = nodes.map(node => ({ id: node.id, val: node.val, col: null, depth: null, children: [node.left?.id ?? null, node.right?.id ?? null] }))
  const snapCols = () => Object.fromEntries(Object.entries(columns).map(([col, values]) => [col, [...values]]))
  const snap = fields => frames.push({
    columns: snapCols(), queue: [], visited: [...visited], current: null, why: null, compare: null, ...fields,
  })
  const queueView = queue => queue.map(([node, col]) => ({ id: node.id, val: node.val, col }))

  if (!root) {
    frames.push({ phase: 'done', activeLine: 2, columns: {}, queue: [], visited: [], current: null, why: 'We do this step and repeat it until the queue is empty. The tree is empty, so there is no root to queue and no column to fill. The result is an empty list.', compare: null, message: 'An empty tree has no vertical columns.' })
    return { input: { tree }, result: [], frames, nodes: layout }
  }

  const queue = [[root, 0]]
  layout[root.id].col = 0
  layout[root.id].depth = 0
  snap({ phase: 'init', activeLine: 3, queue: queueView(queue), why: `We do this step and repeat it until the queue is empty. The root ${root.val} starts the queue at column 0, and every column is empty until a node lands in it.`, message: 'Queue the root at column 0.' })
  while (queue.length) {
    const [node, col] = queue.shift()
    visited.push(node.id)
    ;(columns[col] ??= []).push(node.val)
    snap({ phase: 'visit', activeLine: 6, queue: queueView(queue), current: node.id,
      why: `The queue gives the next node in top-to-bottom, left-to-right order: ${node.val}. It sits in column ${col}, so ${node.val} is appended to column ${col}, which now holds ${columns[col].length} value${columns[col].length === 1 ? '' : 's'}.`,
      message: `Visit ${node.val} and append it to column ${col}.` })
    for (const [child, delta, line] of [[node.left, -1, 7], [node.right, 1, 8]]) {
      if (!child) continue
      layout[child.id].col = col + delta
      layout[child.id].depth = layout[node.id].depth + 1
      queue.push([child, col + delta])
      const side = delta < 0 ? 'left' : 'right'
      snap({ phase: 'enqueue', activeLine: line, queue: queueView(queue), current: node.id,
        why: `${node.val} has a ${side} child, ${child.val}. A ${side} child sits one column ${delta < 0 ? 'left' : 'right'} of its parent, so ${child.val} is queued for column ${col + delta}.`,
        message: `Queue ${child.val} for column ${col + delta}.` })
    }
  }
  const keys = Object.keys(columns).map(Number).sort((a, b) => a - b)
  const result = keys.map(col => [...columns[col]])
  snap({ phase: 'done', activeLine: 9, queue: [], current: null,
    why: `The loop stops here because the queue is empty, so every node has been visited. The columns are now read from column ${keys[0]} to column ${keys.at(-1)}.`,
    message: `Read the columns left to right: ${result.map(values => `[${values.join(', ')}]`).join(', ')}.` })
  return { input: { tree }, result, frames, nodes: layout }
}

export const code = [
  'FUNCTION verticalOrder(root)',
  '  IF root IS NULL THEN RETURN []',
  '  columns ← empty map; queue ← [(root, 0)]',
  '  WHILE queue IS NOT EMPTY',
  '    (node, col) ← DEQUEUE(queue)',
  '    ADD node.val TO columns[col]',
  '    IF node.left IS NOT NULL THEN ENQUEUE (node.left, col − 1)',
  '    IF node.right IS NOT NULL THEN ENQUEUE (node.right, col + 1)',
  '  RETURN columns in increasing col order',
]

export const python = `from collections import defaultdict, deque

def vertical_order(root):
    if root is None:
        return []
    columns = defaultdict(list)
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        columns[col].append(node.val)
        if node.left:
            queue.append((node.left, col - 1))
        if node.right:
            queue.append((node.right, col + 1))
    return [columns[c] for c in sorted(columns)]`

// Pseudocode line -> Python line. Python line 1 is the import and line 3 is the def.
export const pythonLineMap = { 1: 3, 2: 4, 3: 6, 4: 8, 5: 9, 6: 10, 7: 11, 8: 13, 9: 15 }
