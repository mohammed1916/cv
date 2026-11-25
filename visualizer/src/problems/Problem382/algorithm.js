// Linked List Random Node: reservoir sampling over one pass of the list.
// At the i-th node (count = i), keep the node with probability 1/i, so after the pass every node
// has the same chance of being the kept value. The list is built from the input values.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the result to nothing and start at the head.' },
  { id: 'start', label: 'Begin traversal', description: 'Walk from the head once, counting nodes as you go.' },
  { id: 'visit', label: 'Count node', description: 'Increase count to the position of this node.' },
  { id: 'draw', label: 'Random draw', description: 'Draw a number from 1 to count; a draw of 1 has chance 1/count.' },
  { id: 'replace', label: 'Keep node', description: 'The draw was 1, so this node replaces the current result.' },
  { id: 'advance', label: 'Next node', description: 'Move to the next node without changing the result unless the draw selected this one.' },
  { id: 'done', label: 'Return', description: 'Return the value kept after the whole list was seen.' },
]

// Official constraints: 1 <= list length <= 10^4, -10^4 <= Node.val <= 10^4, and at most 10^4 getRandom calls.
// Visual limit (not an official rule): the trace is capped at 100 nodes.
const VISUAL_MAX_NODES = 100

export function parseInput(text) {
  let parsed
  try { parsed = JSON.parse(String(text ?? '')) } catch { throw new Error('Input must be JSON like {"values":[1,2,3]}.') }
  const { values } = parsed ?? {}
  if (!Array.isArray(values) || values.length < 1 || values.length > 10000) throw new Error('values must be an array of 1 to 10000 numbers (a linked list needs at least one node).')
  if (!values.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000)) throw new Error('Each value must be an integer from -10000 to 10000.')
  if (values.length > VISUAL_MAX_NODES) throw new Error(`Visual limit: this visualizer traces lists up to ${VISUAL_MAX_NODES} nodes. The solver itself accepts the full range.`)
  return { values: [...values] }
}

// Small seeded generator so every replay of the same input shows the same draws.
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const DEFAULT_SEED = 382

// draw(count) must return an integer in 1..count. Returns the kept index (0-based), its value and the trace.
export function sampleWithDraws(values, draw) {
  const frames = []
  let result = null
  let resultIndex = null
  let count = 0
  const snap = fields => frames.push({ ...fields, values: [...values], count, resultIndex, result, nodeIndex: fields.nodeIndex ?? null })

  snap({ phase: 'init', activeLine: 2, nodeIndex: null, draw: null, chosen: false, message: 'Set the result to nothing and start at the head.' })
  snap({ phase: 'start', activeLine: 4, nodeIndex: null, draw: null, chosen: false, message: 'Start the traversal from the head.' })

  values.forEach((value, index) => {
    count += 1
    snap({ phase: 'visit', activeLine: 6, nodeIndex: index, draw: null, chosen: false, message: `Visit node ${index} (value ${value}): count = ${count}.` })
    const roll = draw(count)
    const chosen = roll === 1
    snap({ phase: 'draw', activeLine: 7, nodeIndex: index, draw: roll, chosen, message: `Draw ${roll} from 1..${count}: ${chosen ? 'keep this node' : 'keep the current result'}.` })
    if (chosen) {
      result = value
      resultIndex = index
      snap({ phase: 'replace', activeLine: 7, nodeIndex: index, draw: roll, chosen, message: `Result becomes ${value}.` })
    }
    snap({ phase: 'advance', activeLine: 8, nodeIndex: index, draw: roll, chosen, message: `Move past node ${index}.` })
  })

  snap({ phase: 'done', activeLine: 9, nodeIndex: null, draw: null, chosen: false, message: `Return ${result}.` })
  return { result, resultIndex, frames }
}

export function buildTrace({ values }, seed = DEFAULT_SEED) {
  const random = mulberry32(seed)
  const run = sampleWithDraws(values, count => 1 + Math.floor(random() * count))
  return { input: { values }, result: run.result, frames: run.frames, resultIndex: run.resultIndex }
}

export const code = [
  'CLASS Solution(head)',
  '  self.head ← head',
  'FUNCTION getRandom()',
  '  result ← NONE; node ← head; count ← 0',
  '  WHILE node IS NOT NONE',
  '    count ← count + 1',
  '    IF randomInt(1, count) = 1 THEN result ← node.val',
  '    node ← node.next',
  '  RETURN result',
]

export const python = `import random

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def __init__(self, head):
        self.head = head

    def getRandom(self):
        result = None
        node = self.head
        count = 0
        while node:
            count += 1
            if random.randint(1, count) == 1:
                result = node.val
            node = node.next
        return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 8, 2: 10, 3: 12, 4: 13, 5: 16, 6: 17, 7: 18, 8: 20, 9: 21 }
