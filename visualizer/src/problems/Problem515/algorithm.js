// Level-order BFS: process one row at a time, keeping the largest value seen in that row.
// Input is a heap-indexed array: the children of index i sit at 2i+1 and 2i+2, and null means no node.

export const VISUAL_LIMIT = 31

export const phases = [
  { id: 'init', label: 'Start', description: 'Queue the root and start an empty result list.' },
  { id: 'level', label: 'Start row', description: 'Begin a row with the nodes that are currently queued, and reset its maximum.' },
  { id: 'visit', label: 'Visit node', description: 'Dequeue a node, fold its value into the row maximum, and enqueue its children.' },
  { id: 'record', label: 'Record row', description: 'Every node in the row has been visited, so store that row maximum.' },
  { id: 'done', label: 'Complete', description: 'Return one maximum per row, top to bottom.' },
]

// Accepts a JSON array of integers and nulls. Official constraints (unverified against raw statement):
// the number of nodes is between 0 and 10^4 and each value fits in a signed 32-bit integer.
// Visual limit: the picture shows at most 31 array entries.
export function parseInput(text) {
  let arr
  try {
    arr = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array such as [1,3,null,5].')
  }
  if (!Array.isArray(arr)) throw new Error('The input must be a JSON array.')
  if (arr.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} array entries are drawn.`)
  for (const value of arr) {
    if (value === null) continue
    if (!Number.isInteger(value) || value > 2147483647 || value < -2147483648) {
      throw new Error('Each entry must be null or a 32-bit signed integer.')
    }
  }
  if (arr.length > 0 && arr[0] === null) throw new Error('The root (index 0) must hold a value when the array is not empty.')
  return arr
}

export function buildTrace(arr) {
  const frames = []
  const result = []
  let queue = []
  let levelNodes = []
  let current = null
  let levelMax = null
  let depth = 0

  const push = fields => frames.push({
    ...fields,
    queue: [...queue],
    levelNodes: [...levelNodes],
    current,
    levelMax,
    depth,
    maxValues: [...result],
  })

  if (arr.length === 0) {
    push({ phase: 'init', activeLine: 2, why: 'The tree is empty, so there is no row and no maximum to find.', message: 'The tree is empty, so the answer is the empty list.' })
    push({ phase: 'done', activeLine: 12, message: 'Done. 0 rows.' })
    return { input: arr, result: [], frames, tree: arr }
  }

  queue = [0]
  push({ phase: 'init', activeLine: 3, why: `The root ${arr[0]} begins row 0, the only row queued so far, so the queue starts with it.`, message: `Queue the root (value ${arr[0]}) and start an empty result list.` })

  while (queue.length > 0) {
    levelNodes = []
    levelMax = null
    current = null
    const size = queue.length
    push({ phase: 'level', activeLine: 4, message: `Row ${depth} starts with ${size} queued node${size === 1 ? '' : 's'}.` })
    push({ phase: 'level', activeLine: 5, message: `Row ${depth}: levelMax starts at -∞ so any value replaces it.` })

    for (let k = 0; k < size; k++) {
      const node = queue.shift()
      current = node
      push({ phase: 'visit', activeLine: 7, why: `Take the node holding ${arr[node]} from the front of the queue. It belongs to row ${depth}, so it must be checked against this row's maximum.`, message: `Dequeue the node holding ${arr[node]}.` })
      const previousMax = levelMax
      levelMax = levelMax === null ? arr[node] : Math.max(levelMax, arr[node])
      levelNodes.push(node)
      const compare = previousMax === null ? null : {
        left: { label: 'Row maximum so far', value: previousMax },
        right: { label: 'This node', value: arr[node] },
        op: '>',
        verdict: arr[node] > previousMax ? `${arr[node]} becomes the new row maximum.` : `${previousMax} stays the row maximum.`,
      }
      push({ phase: 'visit', activeLine: 8, compare, why: previousMax === null
        ? `This is the first node of row ${depth}, so its value ${arr[node]} starts the row maximum.`
        : `Compare the node value ${arr[node]} with the row maximum ${previousMax}. Keep the larger one.`,
        message: `levelMax = max(levelMax, ${arr[node]}) = ${levelMax}.` })

      const left = 2 * node + 1
      const right = 2 * node + 2
      if (left < arr.length && arr[left] !== null) {
        queue.push(left)
        push({ phase: 'visit', activeLine: 9, why: `The left child ${arr[left]} sits one row below, so it waits in the queue for row ${depth + 1}.`, message: `Enqueue the left child ${arr[left]} for the next row.` })
      }
      if (right < arr.length && arr[right] !== null) {
        queue.push(right)
        push({ phase: 'visit', activeLine: 10, why: `The right child ${arr[right]} also sits one row below, so it joins the queue for row ${depth + 1} after the left child.`, message: `Enqueue the right child ${arr[right]} for the next row.` })
      }
    }

    result.push(levelMax)
    current = null
    push({ phase: 'record', activeLine: 11, why: `The loop for row ${depth} stops here: all ${size} node(s) of that row are visited. Its maximum ${levelMax} is final, so it is stored.`, message:`Row ${depth} maximum ${levelMax} appended to the result.` })
    depth += 1
  }

  push({ phase: 'done', activeLine: 12, why: `The outer loop stops because the queue is empty; no row is left. The ${result.length} stored maximum(s) are the answer.`, message: `Done. ${result.length} row maximum${result.length === 1 ? '' : 's'}: [${result.join(', ')}].` })
  return { input: arr, result: [...result], frames, tree: arr }
}

export const code = [
  'FUNCTION largestValues(root)',
  '  IF root is empty THEN RETURN []',
  '  queue ← [root]; result ← []',
  '  WHILE queue is not empty',
  '    levelMax ← negative infinity',
  '    FOR EACH node dequeued in this row',
  '      node ← dequeue(queue)',
  '      levelMax ← max(levelMax, node.val)',
  '      IF node.left exists THEN enqueue node.left',
  '      IF node.right exists THEN enqueue node.right',
  '    APPEND levelMax TO result',
  '  RETURN result',
]

export const python = `from collections import deque

class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def largest_values(root):
    if root is None:
        return []
    queue = deque([root])
    result = []
    while queue:
        level_max = float('-inf')
        for _ in range(len(queue)):
            node = queue.popleft()
            level_max = max(level_max, node.val)
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        result.append(level_max)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 9, 2: 10, 3: 12, 4: 14, 5: 15, 6: 16, 7: 17, 8: 18, 9: 19, 10: 21, 11: 23, 12: 24 }
