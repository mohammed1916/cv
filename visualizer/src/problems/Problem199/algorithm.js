// BFS by levels: the last node dequeued in each level is the one visible from the right.
// Official constraints (local-reference raw statement): 0 <= node count <= 100, -100 <= Node.val <= 100.

export const phases = [
  { id: 'init', label: 'Start', description: 'Put the root in the queue.' },
  { id: 'level', label: 'Level start', description: 'Count the nodes in the queue: they form one level.' },
  { id: 'dequeue', label: 'Dequeue', description: 'Take the next node of the current level from the front.' },
  { id: 'enqueue-left', label: 'Enqueue left', description: 'Queue the left child for the next level.' },
  { id: 'enqueue-right', label: 'Enqueue right', description: 'Queue the right child for the next level.' },
  { id: 'rightmost', label: 'Rightmost', description: 'The last node of a level is visible from the right.' },
  { id: 'done', label: 'Complete', description: 'Return the visible values, top level first.' },
]

// Level-order array with nulls: [root, left-of-root, right-of-root, ...]. Only real nodes are returned.
export function buildNodes(values) {
  if (values.length === 0) return { root: null, nodes: [], lookup: [] }
  const all = values.map((val, id) => ({ id, val, left: null, right: null, depth: 0, order: 0 }))
  let next = 1
  const queue = [0]
  for (let head = 0; head < queue.length; head++) {
    const parent = all[queue[head]]
    if (next < values.length && values[next] !== null) {
      parent.left = next
      queue.push(next)
    }
    next++
    if (next < values.length && values[next] !== null) {
      parent.right = next
      queue.push(next)
    }
    next++
  }
  // Depth and in-order rank are used only for drawing the tree.
  let rank = 0
  const walk = (id, depth) => {
    if (id === null) return
    const node = all[id]
    node.depth = depth
    walk(node.left, depth + 1)
    node.order = rank++
    walk(node.right, depth + 1)
  }
  walk(0, 0)
  return { root: 0, nodes: queue.map(id => all[id]), lookup: all }
}

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the tree as a JSON level-order array, for example [1, 2, 3, null, 5].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a level-order array.')
  if (values.length > 0 && values[0] === null) throw new Error('The first entry is the root, so it cannot be null.')
  let count = 0
  values.forEach((value, index) => {
    if (value === null) return
    if (!Number.isInteger(value) || value < -100 || value > 100) throw new Error(`Entry ${index} must be an integer from -100 to 100, or null.`)
    count++
  })
  if (count > 100) throw new Error('The tree may contain at most 100 nodes.')
  return values
}

export function buildTrace(values) {
  const { root, nodes, lookup } = buildNodes(values)
  const frames = []
  const rightmostIds = []
  const result = []
  const base = () => ({ nodes, rightmostIds: [...rightmostIds], result: [...result] })

  if (root === null) {
    frames.push({ ...base(), phase: 'init', activeId: null, levelIds: [], queueIds: [], activeLine: 2, why: 'We do this step and repeat it until the queue is empty. The tree has no nodes, so there is nothing to visit and the view starts empty.', compare: null,
      message: 'The tree is empty, so the answer is [].' })
    frames.push({ ...base(), phase: 'done', activeId: null, levelIds: [], queueIds: [], activeLine: 11, why: 'The loop stops here because there was no root to start from. The view is [].', compare: null,
      message: 'Right side view: [].' })
    return { input: values, result: [], nodes, frames }
  }

  let queue = [root]
  frames.push({ ...base(), phase: 'init', activeId: null, levelIds: [], queueIds: [...queue], activeLine: 3, why: `We do this step and repeat it until the queue is empty. First, the root ${lookup[root].val} goes in the queue, since it is the only node of the first level.`, compare: null,
    message: `Start with the root ${lookup[root].val} in the queue.` })

  while (queue.length > 0) {
    const size = queue.length
    const levelIds = [...queue]
    frames.push({ ...base(), phase: 'level', activeId: null, levelIds, queueIds: [...queue], activeLine: 5,
      why: `The queue holds ${size} node${size === 1 ? '' : 's'}, and the loop keeps going while it is not empty. Together they are exactly one level, so the level is processed as a block.`,
      compare: { left: { label: 'Nodes in queue', value: size }, right: { label: 'Empty check', value: 0 }, op: '>', verdict: 'Not empty, so the loop runs for this level.' },
      message: `This level has ${size} node${size === 1 ? '' : 's'}.` })
    const nextQueue = []
    for (let i = 0; i < size; i++) {
      const id = queue[i]
      const node = lookup[id]
      frames.push({ ...base(), phase: 'dequeue', activeId: id, levelIds, queueIds: [...queue.slice(i + 1)], activeLine: 7,
        why: `Node ${node.val} is at position ${i} in this level. Its children will wait in the queue for the next level, which keeps the scan going from top to bottom.`,
        compare: { left: { label: 'Position', value: i }, right: { label: 'Last position', value: size - 1 }, op: i === size - 1 ? '=' : '<', verdict: i === size - 1 ? 'This is the last node of the level.' : 'Not the last, so it is not recorded yet.' },
        message: `Dequeue ${node.val} (position ${i} of ${size - 1} in this level).` })
      if (node.left !== null) {
        nextQueue.push(node.left)
        frames.push({ ...base(), phase: 'enqueue-left', activeId: id, levelIds, queueIds: [...queue.slice(i + 1), ...nextQueue], activeLine: 8,
          why: `Node ${node.val} has a left child ${lookup[node.left].val}, so that child joins the queue for the next level.`, compare: null,
          message: `Enqueue left child ${lookup[node.left].val}.` })
      }
      if (node.right !== null) {
        nextQueue.push(node.right)
        frames.push({ ...base(), phase: 'enqueue-right', activeId: id, levelIds, queueIds: [...queue.slice(i + 1), ...nextQueue], activeLine: 9,
          why: `Node ${node.val} has a right child ${lookup[node.right].val}, so that child joins the queue after the left child.`, compare: null,
          message: `Enqueue right child ${lookup[node.right].val}.` })
      }
      if (i === size - 1) {
        rightmostIds.push(id)
        result.push(node.val)
        frames.push({ ...base(), phase: 'rightmost', activeId: id, levelIds, queueIds: [...nextQueue], activeLine: 10,
          why: `Position ${i} is the last position of this level of ${size}, so ${node.val} is the node seen from the right. It is recorded, and no later node in this level can replace it.`,
          compare: { left: { label: 'Position', value: i }, right: { label: 'Last position', value: size - 1 }, op: '=', verdict: 'Equal, so the node is appended to the view.' },
          message: `${node.val} is the last node of this level, so it is visible: append it.` })
      }
    }
    queue = nextQueue
  }

  frames.push({ ...base(), phase: 'done', activeId: null, levelIds: [], queueIds: [], activeLine: 11,
    why: `The loop stops here because the queue is empty, so no level is left to scan. The view, top to bottom, is [${result.join(', ')}].`, compare: null,
    message: `Right side view: [${result.join(', ')}].` })
  return { input: values, result: [...result], nodes, frames }
}

export const code = [
  'FUNCTION rightSideView(root)',
  '  IF root is empty THEN RETURN []',
  '  result ← []; queue ← [root]',
  '  WHILE queue is not empty',
  '    size ← length(queue)',
  '    FOR i ← 0 TO size - 1',
  '      node ← dequeue(queue)',
  '      IF node.left THEN enqueue(queue, node.left)',
  '      IF node.right THEN enqueue(queue, node.right)',
  '      IF i = size - 1 THEN APPEND node.val TO result',
  '  RETURN result',
]

export const python = `from collections import deque
def right_side_view(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
            if i == size - 1:
                result.append(node.val)
    return result`

// Pseudocode line -> Python line (python line 1 is the deque import).
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 13, 10: 15, 11: 17 }
