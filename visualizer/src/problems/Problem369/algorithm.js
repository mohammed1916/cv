// Plus one on a linked list of decimal digits, most significant digit first.
// A singly linked list cannot be walked backwards, so one forward pass remembers the last node that is not 9.
// Input bounds: the draft statement does not verify numeric or length limits, so only digit values 0..9
// and a nonempty list with no leading zero are enforced here. Unverified: the official length bound.

export const phases = [
  { id: 'start', label: 'Sentinel', description: 'Put a sentinel 0 before the head, so a carry can create a new leading digit.' },
  { id: 'scan', label: 'Scan', description: 'Walk from the head to the tail, looking at each digit.' },
  { id: 'anchor', label: 'Anchor', description: 'This digit is not 9, so it is the latest position where the carry can stop.' },
  { id: 'increment', label: 'Increment', description: 'Add one to the anchor digit. Everything after it was 9, so it must become 0.' },
  { id: 'zero', label: 'Zero out', description: 'Set each digit after the anchor to 0.' },
  { id: 'finish', label: 'Result', description: 'Return the digits, including the new leading 1 when the sentinel changed.' },
]

// Parses a JSON array of digits. Digits must be integers 0..9; the list must be nonempty.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let values
  try {
    values = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON array of digits 0 to 9, for example [1,2,9].')
  }
  if (!Array.isArray(values)) throw new Error('values must be an array.')
  if (values.length === 0) throw new Error('Provide at least one digit.')
  if (values.some(value => !Number.isInteger(value) || value < 0 || value > 9)) {
    throw new Error('Each digit must be an integer from 0 to 9.')
  }
  // Assumption from the draft (unverified): a decimal number has no leading zero unless it is 0 itself.
  if (values.length > 1 && values[0] === 0) throw new Error('Leading zeros are not allowed in a number with more than one digit.')
  return values
}

function listSnapshot(head) {
  const out = []
  for (let node = head; node; node = node.next) out.push({ id: node.id, val: node.val })
  return out
}

export function buildTrace(values) {
  const frames = []
  const nodes = values.map((val, id) => ({ id, val, next: null }))
  nodes.forEach((node, index) => { if (index + 1 < nodes.length) node.next = nodes[index + 1] })
  const sentinel = { id: -1, val: 0, next: nodes[0] }
  const push = fields => frames.push({
    list: listSnapshot(nodes[0]), sentinelVal: sentinel.val, cursor: null, anchor: null, zeroed: [], result: null,
    ...fields,
  })

  push({ phase: 'start', activeLine: 2, anchor: -1, message: 'Sentinel 0 placed before the head. The anchor starts there.' })

  let notNine = sentinel
  for (let node = nodes[0]; node; node = node.next) {
    push({ phase: 'scan', activeLine: 4, cursor: node.id, anchor: notNine.id, message: `Visit digit ${node.val}.` })
    if (node.val !== 9) {
      notNine = node
      push({ phase: 'anchor', activeLine: 5, cursor: node.id, anchor: notNine.id, message: `Digit ${node.val} is not 9, so it is the anchor.` })
    }
  }

  notNine.val += 1
  push({ phase: 'increment', activeLine: 6, anchor: notNine.id, message: `Increment the anchor: it becomes ${notNine.val}.` })

  const zeroed = []
  for (let node = notNine.next; node; node = node.next) {
    node.val = 0
    zeroed.push(node.id)
    push({ phase: 'zero', activeLine: 8, cursor: node.id, anchor: notNine.id, zeroed: [...zeroed], message: `Digit after the anchor is set to 0.` })
  }

  const digits = listSnapshot(nodes[0]).map(entry => entry.val)
  const result = sentinel.val === 1 ? [1, ...digits] : digits
  push({ phase: 'finish', activeLine: 10, anchor: notNine.id, zeroed: [...zeroed], result, message: `Result: ${result.join('')}.` })
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION plusOne(head)',
  '  sentinel ← new node(0) with next = head',
  '  notNine ← sentinel',
  '  FOR node FROM head TO the last node',
  '    IF node.val ≠ 9 THEN notNine ← node',
  '  notNine.val ← notNine.val + 1',
  '  FOR node AFTER notNine',
  '    node.val ← 0',
  '  IF sentinel.val = 1 THEN RETURN sentinel',
  '  RETURN sentinel.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def plusOne(head):
    sentinel = ListNode(0, head)
    not_nine = sentinel
    node = head
    while node:
        if node.val != 9:
            not_nine = node
        node = node.next
    not_nine.val += 1
    node = not_nine.next
    while node:
        node.val = 0
        node = node.next
    return sentinel if sentinel.val == 1 else sentinel.next`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 10, 5: 11, 6: 14, 7: 16, 8: 17, 9: 19, 10: 19 }
