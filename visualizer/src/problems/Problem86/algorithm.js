// Two dummy-headed chains: nodes below x join `less`, the rest join `ge`, and each keeps its original order.
export const phases = [
  { id: 'init', label: 'Start', description: 'Create two empty dummy-headed chains: one for values below x and one for values at least x.' },
  { id: 'scan', label: 'Compare', description: 'Read the next unprocessed node and decide which chain it belongs to.' },
  { id: 'append_less', label: 'Append to less', description: 'The value is below x, so link the node after the tail of the less chain.' },
  { id: 'append_ge', label: 'Append to ≥ x', description: 'The value is at least x, so link the node after the tail of the ≥ x chain.' },
  { id: 'join', label: 'Join', description: 'End the ≥ x chain, then link the tail of the less chain to its head.' },
  { id: 'done', label: 'Complete', description: 'Return the head of the joined chain.' },
]

// Official constraints: at most 200 nodes, values in -100..100, and -200 <= x <= 200.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON, for example {"list":[1,4,3,2,5,2],"x":3}.')
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.list)) throw new Error('Input needs a "list" array of node values.')
  if (data.list.length > 200) throw new Error('The list may hold at most 200 nodes.')
  for (const value of data.list) {
    if (!Number.isInteger(value) || value < -100 || value > 100) throw new Error('Each node value must be an integer from -100 to 100.')
  }
  if (!Number.isInteger(data.x) || data.x < -200 || data.x > 200) throw new Error('x must be an integer from -200 to 200.')
  return { list: [...data.list], x: data.x }
}

export function buildTrace({ list, x }) {
  // Real singly linked nodes; `next` pointers are what the code moves.
  const nodes = list.map((val, id) => ({ id, val, next: null }))
  nodes.forEach((node, index) => { if (index + 1 < nodes.length) node.next = nodes[index + 1] })
  const lessDummy = { id: 'less-dummy', val: null, next: null }
  const geDummy = { id: 'ge-dummy', val: null, next: null }
  let less = lessDummy
  let ge = geDummy

  // Display copies of each chain, in the order nodes were linked into them.
  const sideOf = new Map()
  const lessList = []
  const geList = []
  let merged = null
  const frames = []

  const push = (phase, activeLine, message, currId = null, why = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare: phase === 'scan' && currId !== null
      ? { left: { label: 'Node value', value: nodes[currId].val }, right: { label: 'x', value: x }, op: '<', verdict: nodes[currId].val < x ? 'Smaller, so it goes to the less chain.' : 'Not smaller, so it goes to the ≥ chain.' }
      : null,
    currId,
    x,
    original: nodes.map(node => ({ id: node.id, val: node.val, side: sideOf.get(node.id) ?? 'pending' })),
    less: lessList.map(entry => ({ ...entry })),
    ge: geList.map(entry => ({ ...entry })),
    merged: merged ? merged.map(entry => ({ ...entry })) : null,
  })

  const walk = dummy => {
    const out = []
    for (let node = dummy.next; node; node = node.next) out.push({ id: node.id, val: node.val })
    return out
  }

  push('init', 3, `Start with two empty chains: values below ${x}, and values at least ${x}.`, null, `Nodes will be split by x=${x} as they are read, so both chains start empty and no link is rewired yet.`)

  let curr = nodes[0] ?? null
  while (curr) {
    const node = curr
    const nxt = curr.next
    const isLess = node.val < x
    push('scan', 6, `Node ${node.val}: is ${node.val} < ${x}? ${isLess ? 'yes' : 'no'}.`, node.id, `Node ${node.val} is compared with x=${x} once, and that result picks its chain.`)
    if (isLess) {
      less.next = node
      less = node
      sideOf.set(node.id, 'less')
      lessList.push({ id: node.id, val: node.val })
      push('append_less', 7, `${node.val} < ${x}: append it to the less chain.`, node.id, `${node.val} is below ${x}, so it joins the less chain after the previous less node, keeping its place in the list.`)
    } else {
      ge.next = node
      ge = node
      sideOf.set(node.id, 'ge')
      geList.push({ id: node.id, val: node.val })
      push('append_ge', 9, `${node.val} ≥ ${x}: append it to the ≥ ${x} chain.`, node.id, `${node.val} is at least ${x}, so it joins the ≥ ${x} chain after the previous such node, keeping its place in the list.`)
    }
    curr = nxt
  }

  ge.next = null
  push('join', 11, 'Every node is placed. End the ≥ chain so no stale link remains.', null, `The ≥ chain's last node may still point at an old node, so its next is set to null before joining.`)
  less.next = geDummy.next
  merged = walk(lessDummy)
  push('join', 12, 'Link the tail of the less chain to the head of the ≥ chain.', null, `The less chain's tail (${lessList.length ? lessList[lessList.length - 1].val : 'the dummy'}) now points at the first ≥ node, joining the two halves.`)
  const result = merged.map(entry => entry.val)
  push('done', 13, `Done. Result: [${result.join(', ')}]`, null, `All ${list.length} nodes are in the joined chain: ${lessList.length} below x, ${geList.length} at least x.`)
  return { input: { list: [...list], x }, result, frames }
}

export const code = [
  'FUNCTION partition(head, x)',
  '  less_dummy, greater_dummy ← two new dummy nodes',
  '  less ← less_dummy; greater ← greater_dummy; curr ← head',
  '  WHILE curr is not null',
  '    nxt ← curr.next',
  '    IF curr.val < x THEN',
  '      less.next ← curr; less ← curr',
  '    ELSE',
  '      greater.next ← curr; greater ← curr',
  '    curr ← nxt',
  '  greater.next ← null',
  '  less.next ← greater_dummy.next',
  '  RETURN less_dummy.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
def partition(head, x):
    less_dummy = ListNode(0)
    greater_dummy = ListNode(0)
    less = less_dummy
    greater = greater_dummy
    curr = head
    while curr:
        nxt = curr.next
        if curr.val < x:
            less.next = curr
            less = curr
        else:
            greater.next = curr
            greater = curr
        curr = nxt
    greater.next = None
    less.next = greater_dummy.next
    return less_dummy.next`

// Pseudocode line -> Python line (1-based, counting the ListNode class above the function).
export const pythonLineMap = { 1: 5, 2: 6, 3: 8, 4: 11, 5: 12, 6: 13, 7: 14, 8: 16, 9: 17, 10: 19, 11: 20, 12: 21, 13: 22 }
