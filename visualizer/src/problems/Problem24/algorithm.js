// Swap Nodes in Pairs: relink each adjacent pair through a dummy head.
// Node values never move; only `next` links change. Frames copy the chain at each step.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create a dummy node in front of the head and point prev at it.' },
  { id: 'check', label: 'Check pair', description: 'Continue only while prev has two nodes after it.' },
  { id: 'identify', label: 'Name the pair', description: 'first is the node after prev; second is the node after first.' },
  { id: 'relink', label: 'Relink pair', description: 'Point prev at second, make first skip over second, then make second point back to first.' },
  { id: 'advance', label: 'Advance', description: 'The swapped pair now ends with first, so move prev onto it.' },
  { id: 'done', label: 'Return', description: 'Return dummy.next, the new head.' },
]

// Official constraints: 0 <= list length <= 100 and 0 <= Node.val <= 100.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim() || '[]')
  } catch {
    throw new Error('Enter the list as a JSON array of integers, for example [1,2,3].')
  }
  if (!Array.isArray(values) || !values.every(value => Number.isInteger(value))) {
    throw new Error('The list must be a JSON array of integers.')
  }
  if (values.length > 100) throw new Error('The official constraints allow at most 100 nodes.')
  if (values.some(value => value < 0 || value > 100)) throw new Error('Node values must be between 0 and 100.')
  return values
}

export function buildTrace(values) {
  const ids = ['dummy', ...values.map((_, index) => `n${index + 1}`)]
  const valueOf = { dummy: null }
  values.forEach((value, index) => { valueOf[`n${index + 1}`] = value })
  const links = {}
  ids.forEach((id, index) => { links[id] = ids[index + 1] ?? null })

  const frames = []
  let pairs = 0
  // Spoken reason for each pseudocode line, built from the values in that frame.
  const nameOf = id => (id === 'dummy' ? 'dummy' : `node ${valueOf[id]}`)
  const WHY = {
    2: () => 'A dummy node in front of the head gives the first pair a previous node, like every other pair.',
    3: () => 'prev starts at the dummy so the loop can walk through the pairs from the beginning.',
    4: f => (f.second ? `${nameOf(f.first)} and ${nameOf(f.second)} both follow prev, so this pair can be swapped.` : `Only ${f.first ? 'one node' : 'no node'} follows prev, so there is no complete pair left.`),
    5: f => `first takes ${nameOf(f.first)} so its link can change without losing it.`,
    6: f => `second takes ${nameOf(f.second)}, the node that will move in front.`,
    7: f => `prev.next = ${nameOf(f.second)} is written first, so the rest of the chain after ${nameOf(f.first)} is not lost.`,
    8: f => `${nameOf(f.first)} skips over ${nameOf(f.second)} using the link saved before the change.`,
    9: f => `${nameOf(f.second)} points back to ${nameOf(f.first)}, which finishes this pair.`,
    10: f => `${nameOf(f.first)} is now the second node of the swapped pair, so it becomes the next prev.`,
    11: () => 'The dummy holds the new head, so the answer is the node after it.',
  }
  const snapshot = fields => {
    // Walk from dummy along next links; nodes not reached are held only by a pointer.
    const chain = []
    for (let id = 'dummy'; id; id = links[id]) chain.push({ id, val: valueOf[id] })
    const reached = new Set(chain.map(node => node.id))
    const detached = ids.slice(1).filter(id => !reached.has(id)).map(id => ({ id, val: valueOf[id] }))
    const why = WHY[fields.activeLine]?.(fields) ?? null
    frames.push({ why, compare: null, ...fields, pairs, chain, detached })
  }

  snapshot({ phase: 'init', activeLine: 2, prev: null, first: null, second: null,
    message: 'Create dummy in front of the head so the first pair is handled like any other.' })
  snapshot({ phase: 'init', activeLine: 3, prev: 'dummy', first: null, second: null, message: 'prev = dummy.' })

  for (;;) {
    const prev = frames.at(-1).prev
    const first = links[prev]
    const second = first ? links[first] : null
    if (!first || !second) {
      snapshot({ phase: 'check', activeLine: 4, prev, first: first ?? null, second: null,
        compare: { left: { label: 'Nodes after prev', value: first ? 1 : 0 }, right: { label: 'Needed', value: 2 }, op: '<', verdict: 'Fewer than two, so the loop stops.' },
        message: 'Fewer than two nodes after prev, so the loop stops.' })
      break
    }
    snapshot({ phase: 'check', activeLine: 4, prev, first, second,
      compare: { left: { label: 'Nodes after prev', value: 2 }, right: { label: 'Needed', value: 2 }, op: '=', verdict: 'Two nodes follow, so the pair is swapped.' },
      message: `Pair found: ${valueOf[first]} and ${valueOf[second]} follow prev.` })
    snapshot({ phase: 'identify', activeLine: 5, prev, first, second, message: `first = node ${valueOf[first]}.` })
    snapshot({ phase: 'identify', activeLine: 6, prev, first, second, message: `second = node ${valueOf[second]}.` })

    links[prev] = second
    snapshot({ phase: 'relink', activeLine: 7, prev, first, second,
      message: `prev.next = second. The chain now enters the pair at ${valueOf[second]}.` })
    links[first] = links[second]
    snapshot({ phase: 'relink', activeLine: 8, prev, first, second,
      message: `first.next = second.next. first now skips over ${valueOf[second]}.` })
    links[second] = first
    pairs += 1
    snapshot({ phase: 'relink', activeLine: 9, prev, first, second,
      message: `second.next = first. Pair ${pairs} is swapped.` })

    frames.push({ ...frames.at(-1), why: WHY[10]({ first }), compare: null, phase: 'advance', activeLine: 10, prev: first, first: null, second: null,
      message: `prev = first (${valueOf[first]}). The next pair starts after it.` })
  }

  snapshot({ phase: 'done', activeLine: 11, prev: null, first: null, second: null, message: 'Return dummy.next as the new head.' })
  const result = frames.at(-1).chain.slice(1).map(node => node.val)
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION swapPairs(head)',
  '  dummy ← new node whose next is head',
  '  prev ← dummy',
  '  WHILE prev.next AND prev.next.next DO',
  '    first ← prev.next',
  '    second ← prev.next.next',
  '    prev.next ← second',
  '    first.next ← second.next',
  '    second.next ← first',
  '    prev ← first',
  '  RETURN dummy.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def swap_pairs(head):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next and prev.next.next:
        first = prev.next
        second = prev.next.next
        prev.next = second
        first.next = second.next
        second.next = first
        prev = first
    return dummy.next`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 10, 6: 11, 7: 12, 8: 13, 9: 14, 10: 15, 11: 16 }
