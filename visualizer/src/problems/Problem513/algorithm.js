// Level-order BFS: the first node of each level is the leftmost node of that level.
// Input uses LeetCode level-order serialization: null marks a missing child of an existing
// node, and no slots are reserved for children of missing nodes.

export const phases = [
  { id: 'start', label: 'Start', description: 'Put the root in the queue and take it as the leftmost value so far.' },
  { id: 'level', label: 'New level', description: 'The first node still in the queue starts this level, so its value is the leftmost of the level.' },
  { id: 'visit', label: 'Dequeue node', description: 'Remove the next node of the current level from the front of the queue.' },
  { id: 'child', label: 'Enqueue child', description: 'Add an existing child to the back of the queue for the next level.' },
  { id: 'done', label: 'Complete', description: 'The leftmost value of the last level processed is the answer.' },
]

const INT_MIN = -(2 ** 31)
const INT_MAX = 2 ** 31 - 1

// Visual limit: at most 31 array entries (five levels) so the tree fits the canvas.
// The solver itself accepts any size.
export function parseInput(text) {
  let arr
  try {
    arr = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array in level order, such as [2,1,3,null,4].')
  }
  if (!Array.isArray(arr)) throw new Error('arr must be an array.')
  if (arr.length === 0 || arr[0] === null) throw new Error('The root must be a value, not null.')
  if (arr.length > 31) throw new Error('Visual limit: use at most 31 entries.')
  arr.forEach((value, index) => {
    if (value !== null && (!Number.isInteger(value) || value < INT_MIN || value > INT_MAX)) {
      throw new Error(`Entry ${index} must be an integer or null.`)
    }
  })
  buildTree(arr) // throws when non-null values are left over after the tree is complete
  return arr
}

// Builds nodes whose id is the array position they came from.
export function buildTree(arr) {
  const nodes = []
  const make = (index, depth) => {
    const node = { id: index, val: arr[index], depth, left: null, right: null, x: 0 }
    nodes.push(node)
    return node
  }
  const root = make(0, 0)
  const queue = [root]
  let cursor = 1
  for (let head = 0; head < queue.length && cursor < arr.length; head++) {
    const parent = queue[head]
    if (cursor < arr.length && arr[cursor] !== null) {
      parent.left = make(cursor, parent.depth + 1)
      queue.push(parent.left)
    }
    cursor++
    if (cursor < arr.length && arr[cursor] !== null) {
      parent.right = make(cursor, parent.depth + 1)
      queue.push(parent.right)
    }
    cursor++
  }
  for (let index = cursor; index < arr.length; index++) {
    if (arr[index] !== null) throw new Error(`Entry ${index} has no parent in the level-order layout.`)
  }
  // Horizontal rank from an in-order walk, so the drawing never overlaps.
  let rank = 0
  const walk = node => {
    if (!node) return
    walk(node.left)
    node.x = rank++
    walk(node.right)
  }
  walk(root)
  nodes.forEach(node => { node.x = nodes.length > 1 ? node.x / (nodes.length - 1) : 0.5 })
  return { root, nodes }
}

export function buildTrace(arr) {
  const { root, nodes } = buildTree(arr)
  const tree = {
    rootId: root ? root.id : null,
    nodes: nodes.map(node => ({ id: node.id, val: node.val, depth: node.depth, x: node.x, leftId: node.left ? node.left.id : null, rightId: node.right ? node.right.id : null })),
  }
  const frames = []
  const queue = []
  const processed = []
  let levelIds = []
  const push = fields => frames.push({
    queue: queue.map(node => node.id),
    processed: [...processed],
    levelIds: [...levelIds],
    current: null,
    leftmost: null,
    depth: 0,
    result: null,
    ...fields,
    ...(fields.levelIds ? { levelIds: [...fields.levelIds] } : {}),
  })

  if (!root) {
    push({ phase: 'done', activeLine: 2, result: null, why: 'The tree has no node at all, so there is no value to return and the answer is null.', message: 'Empty tree: return null.' })
    return { input: arr, result: null, frames, tree }
  }

  queue.push(root)
  let leftmost = root.val
  push({ phase: 'start', activeLine: 4, leftmost, why: `The root ${root.val} is alone on level 0, so it is the leftmost value seen so far.`, message: `Queue the root ${root.val}. Leftmost so far: ${leftmost}.` })

  while (queue.length > 0) {
    const levelNodes = [...queue]
    levelIds = levelNodes.map(node => node.id)
    leftmost = levelNodes[0].val
    const depth = levelNodes[0].depth
    push({ phase: 'level', activeLine: 6, leftmost, depth, why: `Level ${depth} holds ${levelNodes.length} queued node(s). Its first one, ${leftmost}, is the leftmost node of this level, so it replaces the older leftmost value.`, message: `Level ${depth} starts. Its first node is ${leftmost}.` })
    for (const node of levelNodes) {
      queue.shift()
      processed.push(node.id)
      push({ phase: 'visit', activeLine: 8, current: node.id, leftmost, depth, why: `Remove ${node.val} from the front of the queue so its children can be queued for level ${depth + 1}. The rest of level ${depth} still waits its turn.`, message: `Dequeue ${node.val} from level ${depth}.` })
      if (node.left) {
        queue.push(node.left)
        push({ phase: 'child', activeLine: 9, current: node.id, leftmost, depth, why: `${node.val} has a left child ${node.left.val}. It sits one level deeper, so it joins the back of the queue for level ${depth + 1}.`, message: `${node.val} has a left child ${node.left.val}; enqueue it.` })
      }
      if (node.right) {
        queue.push(node.right)
        push({ phase: 'child', activeLine: 10, current: node.id, leftmost, depth, why: `${node.val} has a right child ${node.right.val}. It is queued after any left sibling, so it is one level deeper and to the right.`, message: `${node.val} has a right child ${node.right.val}; enqueue it.` })
      }
    }
  }
  push({ phase: 'done', activeLine: 11, result: leftmost, leftmost, depth: frames.at(-1).depth, why: `The loop stops here because the queue is empty: no deeper level is left. The last level started with leftmost ${leftmost}, so that is the answer.`, message: `Return the bottom-left value ${leftmost}.` })
  return { input: arr, result: leftmost, frames, tree }
}

export const code = [
  'FUNCTION findBottomLeftValue(root)',
  '  IF root is empty THEN RETURN null',
  '  queue ← [root]',
  '  leftmost ← root.val',
  '  WHILE queue is not empty',
  '    leftmost ← value of the first node in queue',
  '    FOR EACH node IN the nodes of this level',
  '      remove the first node from queue',
  '      IF node.left exists THEN append node.left TO queue',
  '      IF node.right exists THEN append node.right TO queue',
  '  RETURN leftmost',
]

export const python = `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def find_bottom_left_value(root):
    if root is None:
        return None
    queue = deque([root])
    leftmost = root.val
    while queue:
        leftmost = queue[0].val
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return leftmost`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 9, 2: 10, 3: 12, 4: 13, 5: 14, 6: 15, 7: 16, 8: 17, 9: 18, 10: 20, 11: 22 }
