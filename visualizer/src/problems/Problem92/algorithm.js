// Dummy-head pointer splicing: move each node after the window's first node to the front of the window.
export const phases = [
  { id: 'init', label: 'Dummy head', description: 'Create a dummy node in front of the head so the first position can change like any other.' },
  { id: 'locate_prev', label: 'Find prev', description: 'Advance prev to the node just before position left.' },
  { id: 'reverse', label: 'Splice', description: 'Move curr.next to just after prev, which reverses the window one node at a time.' },
  { id: 'done', label: 'Complete', description: 'The window is reversed and the links on both sides are intact.' },
]

// Input is JSON: {"list": [...], "left": l, "right": r}. Official constraints: 1 <= n <= 500,
// -500 <= value <= 500, and 1 <= left <= right <= n.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"list": [1, 2, 3], "left": 1, "right": 2}.')
  }
  const { list, left, right } = parsed ?? {}
  if (!Array.isArray(list)) throw new Error('"list" must be an array.')
  if (list.length < 1 || list.length > 500) throw new Error('The list must have between 1 and 500 nodes.')
  if (!list.every(v => Number.isInteger(v) && v >= -500 && v <= 500)) throw new Error('Each value must be an integer from -500 to 500.')
  if (!Number.isInteger(left) || !Number.isInteger(right)) throw new Error('"left" and "right" must be integers.')
  if (!(1 <= left && left <= right && right <= list.length)) throw new Error('Positions must satisfy 1 <= left <= right <= list length.')
  return { list, left, right }
}

// Snapshot of the chain after the dummy node, plus the ids the pointers name (null when unset).
function snapshot(dummy) {
  const chain = []
  for (let node = dummy.next; node; node = node.next) chain.push({ id: node.id, val: node.val })
  return chain
}

export function buildTrace({ list, left, right }) {
  const frames = []
  const nodes = list.map((val, index) => ({ id: `n${index + 1}`, val, next: null }))
  nodes.forEach((node, index) => { node.next = nodes[index + 1] ?? null })
  const dummy = { id: 'dummy', val: 0, next: nodes[0] ?? null }
  let prev = dummy
  let curr = null
  let moved = null
  const push = (fields) => frames.push({
    chain: snapshot(dummy), left, right,
    prevId: prev ? prev.id : null, currId: curr ? curr.id : null, movedId: moved ? moved.id : null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: `Create a dummy node before the head. The reverse window is positions ${left}..${right}.` })
  push({ phase: 'init', activeLine: 3, message: 'prev starts at the dummy node.' })

  for (let step = 1; step <= left - 1; step++) {
    prev = prev.next
    push({ phase: 'locate_prev', activeLine: 4, message: `Advance prev to the node with value ${prev.val} (position ${step}).` })
  }

  curr = prev.next
  push({ phase: 'reverse', activeLine: 5, message: `curr is the first node of the window (value ${curr.val}). It stays in place while later nodes move in front of it.` })

  for (let step = 1; step <= right - left; step++) {
    moved = curr.next
    push({ phase: 'reverse', activeLine: 7, message: `moved = curr.next (value ${moved.val}). It will be spliced out and placed right after prev.` })
    curr.next = moved.next
    push({ phase: 'reverse', activeLine: 8, message: `curr.next now skips over ${moved.val}.` })
    moved.next = prev.next
    push({ phase: 'reverse', activeLine: 9, message: `moved.next = prev.next, so ${moved.val} points at the node that prev currently leads to.` })
    prev.next = moved
    push({ phase: 'reverse', activeLine: 10, message: `prev.next = moved. Value ${moved.val} now sits right after prev.` })
  }

  const result = []
  for (let node = dummy.next; node; node = node.next) result.push(node.val)
  push({ phase: 'done', activeLine: 11, message: `Done. Result: [${result.join(', ')}].` })
  return { input: { list, left, right }, result, frames }
}

export const code = [
  'FUNCTION reverseBetween(head, left, right)',
  '  dummy ← a new node whose next is head',
  '  prev ← dummy',
  '  REPEAT left - 1 TIMES: prev ← prev.next',
  '  curr ← prev.next',
  '  REPEAT right - left TIMES',
  '    moved ← curr.next',
  '    curr.next ← moved.next',
  '    moved.next ← prev.next',
  '    prev.next ← moved',
  '  RETURN dummy.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class Solution:
    def reverseBetween(self, head, left, right):
        dummy = ListNode(0, head)
        prev = dummy
        for _ in range(left - 1):
            prev = prev.next
        curr = prev.next
        for _ in range(right - left):
            moved = curr.next
            curr.next = moved.next
            moved.next = prev.next
            prev.next = moved
        return dummy.next`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 11, 6: 12, 7: 13, 8: 14, 9: 15, 10: 16, 11: 17 }
