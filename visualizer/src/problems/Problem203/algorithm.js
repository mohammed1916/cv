// Dummy-head walk: unlink every node whose value equals val, otherwise advance prev.
// Official constraints (checked against the local statement archive): the list holds 0..10^4 nodes,
// 1 <= Node.val <= 50 and 0 <= val <= 50.
// Visual limit (not a solver limit): this page traces at most VISUAL_NODE_LIMIT nodes.
export const VISUAL_NODE_LIMIT = 40
export const DUMMY_ID = -1

export const phases = [
  { id: 'init', label: 'Start', description: 'Put a dummy node in front of the head, so the first node is removed the same way as any other.' },
  { id: 'check', label: 'Inspect node', description: 'Read the node after prev and compare its value with val.' },
  { id: 'remove', label: 'Unlink', description: 'The value matches, so prev jumps over the node. prev stays put to inspect the next node.' },
  { id: 'keep', label: 'Advance', description: 'The value differs, so the node stays and prev moves onto it.' },
  { id: 'done', label: 'Complete', description: 'Return the list that follows the dummy node.' },
]

// Input: line 1 is the list as a JSON array of integers, line 2 is val.
export function parseInput(text) {
  const lines = String(text ?? '').split('\n').map(line => line.trim()).filter(Boolean)
  if (lines.length !== 2) throw new Error('Enter the list as a JSON array on line 1 and val on line 2.')
  let values
  try {
    values = JSON.parse(lines[0])
  } catch {
    throw new Error('The list must be a JSON array of integers.')
  }
  if (!Array.isArray(values) || !values.every(Number.isInteger)) throw new Error('The list must be a JSON array of integers.')
  if (values.length > VISUAL_NODE_LIMIT) throw new Error(`This visual traces at most ${VISUAL_NODE_LIMIT} nodes. The official limit is 10,000.`)
  if (!values.every(value => value >= 1 && value <= 50)) throw new Error('Node values must be between 1 and 50.')
  if (!/^-?\d+$/.test(lines[1])) throw new Error('val must be an integer.')
  const val = Number(lines[1])
  if (val < 0 || val > 50) throw new Error('val must be between 0 and 50.')
  return { values, val }
}

export function buildTrace({ values, val }) {
  const nodes = values.map((value, id) => ({ id, val: value, next: null, removed: false }))
  nodes.forEach((node, index) => { node.next = nodes[index + 1] ?? null })
  const dummy = { id: DUMMY_ID, val: null, next: nodes[0] ?? null }
  const kept = new Set()
  const frames = []
  let prev = dummy

  const chainIds = () => {
    const ids = []
    for (let node = dummy.next; node; node = node.next) ids.push(node.id)
    return ids
  }
  // Each frame is a complete snapshot: copies of the chain, the node states and the pointers.
  const push = (phase, activeLine, message, currId = null) => frames.push({
    phase,
    activeLine,
    message,
    val,
    prevId: prev.id,
    currId,
    chain: [DUMMY_ID, ...chainIds()],
    nodes: nodes.map(node => ({ id: node.id, val: node.val, state: node.removed ? 'removed' : kept.has(node.id) ? 'kept' : 'pending' })),
  })

  push('init', 2, `Create a dummy node whose next is the head. Remove every ${val}.`)
  push('init', 3, 'Set prev to the dummy node.')
  while (prev.next) {
    const node = prev.next
    push('check', 5, `Read node ${node.val}, the node after prev.`, node.id)
    push('check', 6, `Compare ${node.val} with ${val}.`, node.id)
    if (node.val === val) {
      prev.next = node.next
      node.removed = true
      push('remove', 7, `${node.val} matches. prev now skips over it.`, node.id)
    } else {
      kept.add(node.id)
      prev = node
      push('keep', 9, `${node.val} stays, so prev moves onto it.`)
    }
  }
  const result = chainIds().map(id => nodes[id].val)
  push('done', 10, `Done. ${result.length} value${result.length === 1 ? '' : 's'} remain.`)
  return { input: { values, val }, result, frames }
}

export const code = [
  'FUNCTION removeElements(head, val)',
  '  dummy ← new node whose next is head',
  '  prev ← dummy',
  '  WHILE prev.next is not empty',
  '    curr ← prev.next',
  '    IF curr.val = val THEN',
  '      prev.next ← curr.next',
  '    ELSE',
  '      prev ← curr',
  '  RETURN dummy.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_elements(head, val):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next:
        curr = prev.next
        if curr.val == val:
            prev.next = curr.next
        else:
            prev = curr
    return dummy.next`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 10, 6: 11, 7: 12, 8: 13, 9: 14, 10: 15 }
