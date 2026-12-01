// Level-order BFS: each pass removes exactly one queue layer, records its values,
// and queues the children of that layer for the next pass.

export const phases = [
  { id: 'init', label: 'Start', description: 'Put the root in the queue and start with an empty result.' },
  { id: 'level', label: 'Start level', description: 'Count the nodes in the queue now; those nodes form one depth.' },
  { id: 'visit', label: 'Visit node', description: 'Remove the front node, add its value to this level, and keep the id.' },
  { id: 'enqueue', label: 'Queue children', description: 'Append the node children, in order, to the back of the queue for the next depth.' },
  { id: 'record', label: 'Record level', description: 'The whole level has been visited, so append its values to the result.' },
  { id: 'done', label: 'Complete', description: 'Every depth has been recorded.' },
]

// Input: LeetCode-style level-order encoding. Each child group is followed by null,
// so [1,null,2,3,null,4,null] is 1 with children [2,3] and 2 with child [4].
// Verified locally: height and node-count limits are stated in the source; this
// visual keeps at most 20 nodes so the diagram stays readable (a visual limit).
const VISUAL_MAX_NODES = 20

export function parseInput(text) {
  let arr
  try {
    arr = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array, for example [1,null,2,3,null,4,null], or [] for an empty tree.')
  }
  if (!Array.isArray(arr)) throw new Error('The input must be a JSON array.')
  if (arr.length > 0 && (!Number.isInteger(arr[0]))) throw new Error('The first value must be the root integer.')
  if (arr.length === 0) return null
  if (arr.length > 1 && arr[1] !== null) throw new Error('The root must be followed by null.')
  const root = { val: arr[0], children: [] }
  const queue = [root]
  let i = 2
  let nodes = 1
  let head = 0
  while (head < queue.length) {
    const parent = queue[head++]
    while (i < arr.length && arr[i] !== null) {
      if (!Number.isInteger(arr[i])) throw new Error(`Value at position ${i} must be an integer or null.`)
      const child = { val: arr[i], children: [] }
      parent.children.push(child)
      queue.push(child)
      nodes++
      i++
    }
    if (i < arr.length) i++ // skip the null that ends this parent's children
    if (nodes > VISUAL_MAX_NODES) throw new Error(`The visual keeps at most ${VISUAL_MAX_NODES} nodes.`)
  }
  if (i < arr.length) throw new Error('Values remain after every child group was read; check the null separators.')
  return root
}

export function buildTrace(root) {
  const frames = []
  const result = []

  if (root === null) {
    frames.push({ phase: 'init', activeLine: 2, queue: [], levelIds: [], result: [], current: null, why: 'The idea: keep a queue of nodes waiting to be visited, and handle one whole depth per pass. Here there are no nodes, so the answer is empty.', compare: null, message: 'Empty tree: return [].' })
    frames.push({ phase: 'done', activeLine: 10, queue: [], levelIds: [], result: [], current: null, why: 'The loop stops here at once because the queue is empty from the start.', compare: null, message: 'Done. 0 levels.' })
    return { input: root, result: [], frames }
  }

  // Ids follow the order nodes are queued, which is level order.
  let nextId = 1
  const queue = [{ id: 0, val: root.val, node: root }]
  const snapshotQueue = () => queue.map(entry => ({ id: entry.id, val: entry.val }))
  const push = fields => frames.push({
    queue: snapshotQueue(),
    result: result.map(level => [...level]),
    levelIds: [],
    level: [],
    current: null,
    why: '',
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 3, why: 'The idea: visit one whole depth per pass, and repeat until the queue is empty. The queue holds the root first, so the first pass is depth 0.', message: 'Start: queue = [root], result = [].' })

  while (queue.length > 0) {
    const size = queue.length
    const level = []
    const levelIds = queue.map(entry => entry.id)
    push({ phase: 'level', activeLine: 5, levelIds, level: [],
      why: `Count the ${size} node(s) in the queue now. Only these nodes belong to depth ${result.length}; their children will wait for the next pass.`,
      compare: { left: { label: 'Nodes in this depth', value: size }, right: { label: 'Queue', value: queue.length }, op: '=', verdict: 'The queue is exactly this depth, so the pass will not mix depths.' },
      message: `Depth ${result.length}: ${size} node(s) in the queue form this level.` })
    for (let k = 0; k < size; k++) {
      const entry = queue.shift()
      level.push(entry.val)
      push({ phase: 'visit', activeLine: 7, levelIds, level: [...level], current: entry.id,
        why: `Remove the front node ${entry.val} and add it to depth ${result.length}. The inner loop repeats for each of the ${size} nodes in this depth.`,
        compare: { left: { label: 'Visited so far', value: k + 1 }, right: { label: 'Depth size', value: size }, op: k + 1 < size ? '<' : '=', verdict: k + 1 < size ? 'More nodes in this depth.' : 'Whole depth visited.' },
        message: `Visit ${entry.val}; add it to level ${result.length}.` })
      for (const child of entry.node.children) {
        queue.push({ id: nextId++, val: child.val, node: child })
      }
      push({ phase: 'enqueue', activeLine: 8, levelIds, level: [...level], current: entry.id,
        why: entry.node.children.length
          ? `The children of ${entry.val} go to the back of the queue, in their order, so they are handled after this depth.`
          : `${entry.val} has no children, so nothing is added to the queue for the next depth.`,
        compare: null,
        message: entry.node.children.length
          ? `Queue ${entry.node.children.length} child(ren) of ${entry.val} for the next depth.`
          : `${entry.val} has no children.` })
    }
    result.push(level)
    push({ phase: 'record', activeLine: 9, levelIds: [], level: [...level],
      why: `The inner loop stops here because all ${size} nodes of depth ${result.length - 1} were visited. The completed level is added to the result, and the outer loop checks whether the queue still has nodes.`,
      compare: { left: { label: 'Queue left', value: queue.length }, right: { label: 'Zero', value: 0 }, op: queue.length > 0 ? '>' : '=', verdict: queue.length > 0 ? 'Nodes remain, so another depth starts.' : 'Empty, so the outer loop stops.' },
      message: `Record level ${result.length - 1}: [${level.join(', ')}].` })
  }

  push({ phase: 'done', activeLine: 10, why: `The loop stops here because the queue is empty: every depth has been recorded, ${result.length} in total.`, compare: null, message: `Done. ${result.length} level(s).` })
  return { input: root, result: result.map(level => [...level]), frames }
}

export const code = [
  'FUNCTION levelOrder(root)',
  '  IF root is empty THEN RETURN []',
  '  result ← empty list; queue ← [root]',
  '  WHILE queue is not empty',
  '    size ← length of queue; level ← empty list',
  '    REPEAT size TIMES',
  '      node ← remove the front of queue; APPEND node.val TO level',
  '      APPEND every child of node TO the back of queue',
  '    APPEND level TO result',
  '  RETURN result',
]

export const python = `from collections import deque

class Node:
    def __init__(self, val=None, children=None):
        self.val = val
        self.children = children if children is not None else []

def level_order(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        size = len(queue)
        level = []
        for _ in range(size):
            node = queue.popleft()
            level.append(node.val)
            queue.extend(node.children)
        result.append(level)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 8, 2: 9, 3: 11, 4: 13, 5: 14, 6: 16, 7: 17, 8: 19, 9: 20, 10: 21 }
