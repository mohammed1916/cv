// Rewire the list in one pass. odd and even walk alternate nodes, each even node is
// unlinked from the odd chain, then the saved even chain is attached after the last odd node.
// The linked list is modelled as an array of next indices (-1 means null), so each frame
// can hold a complete copy of the pointers.

// Visual limit (not an official bound): the trace shows at most this many nodes.
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Keep the first node as odd and the second as even, and remember the even head.' },
  { id: 'rewire', label: 'Rewire pairs', description: 'Link each odd node to the node after the even one, then link each even node to the next odd node.' },
  { id: 'join', label: 'Join chains', description: 'Attach the saved even chain after the last odd node.' },
  { id: 'done', label: 'Complete', description: 'Return the head. Its chain now lists odd positions first, then even positions.' },
]

export const code = [
  'FUNCTION oddEvenList(head)',
  '  IF head is empty OR head.next is empty THEN RETURN head',
  '  odd ← head; even ← head.next; evenHead ← even',
  '  WHILE even is not empty AND even.next is not empty',
  '    odd.next ← even.next; odd ← odd.next',
  '    even.next ← odd.next; even ← even.next',
  '  odd.next ← evenHead',
  '  RETURN head',
]

export const python = `def odd_even_list(head):
    if not head or not head.next:
        return head
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 9, 7: 11, 8: 12 }

// Input is JSON: { "values": [integers] }. Official bounds: 0 <= node count <= 10^4 and
// -10^6 <= Node.val <= 10^6 (checked against the local statement). The visual limit is stricter.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "values": [integers] }.')
  }
  if (!data || !Array.isArray(data.values) || !data.values.every(Number.isInteger)) {
    throw new Error('Use { "values": [integers] }.')
  }
  if (data.values.length > 10000) throw new Error('The list has at most 10^4 nodes.')
  if (!data.values.every(value => value >= -1e6 && value <= 1e6)) throw new Error('Each value must be between -10^6 and 10^6.')
  if (data.values.length > VISUAL_LIMIT) throw new Error(`Visual limit: this trace shows at most ${VISUAL_LIMIT} nodes.`)
  return { values: [...data.values] }
}

export function buildTrace({ values }) {
  const n = values.length
  const next = values.map((_, index) => (index + 1 < n ? index + 1 : -1))
  const frames = []
  let odd = null
  let even = null
  let evenHead = null
  const toNode = index => (index === -1 ? null : index)
  const push = fields => frames.push({
    odd: toNode(odd), even: toNode(even), evenHead: toNode(evenHead), next: [...next], why: null, compare: null, ...fields,
  })
  const listFrom = start => {
    const order = []
    let cursor = start
    while (cursor !== -1 && cursor !== null && order.length <= n) {
      order.push(values[cursor])
      cursor = next[cursor]
    }
    return order
  }

  const idea = 'We do this step and repeat it until the even pointer runs out of nodes. Each pass moves the odd and even pointers forward by two.'
  if (n < 2) {
    push({ phase: 'init', activeLine: 2, why: `${idea} With ${n === 0 ? 'no nodes' : 'one node'}, there is nothing to pair, so the loop is skipped.`, message: n === 0 ? 'The list is empty: return it unchanged.' : 'One node: nothing to rearrange.' })
    const result = listFrom(n === 0 ? -1 : 0)
    push({ phase: 'done', activeLine: 8, why: 'The early return stops here, because a list with fewer than two nodes is already in the right order.', message: 'Return the head.', result })
    return { input: [...values], result, frames }
  }

  odd = 0
  even = 1
  evenHead = 1
  push({ phase: 'init', activeLine: 3,
    why: `${idea} Here odd starts at node ${values[odd]} and even at node ${values[even]}. The even head is saved so the even chain can be attached at the end.`,
    message: `odd = node ${values[odd]}, even = node ${values[even]}; the even head is saved.` })

  while (even !== -1 && next[even] !== -1) {
    push({ phase: 'rewire', activeLine: 4, why: `Even node ${values[even]} has a next node, so there is an odd node after it to pair with.`, message: `Even node ${values[even]} has a next node, so keep rewiring.` })
    next[odd] = next[even]
    odd = next[odd]
    push({ phase: 'rewire', activeLine: 5, why: `odd.next skips over the even node ${values[even]}, so the odd chain now reaches node ${values[odd]}.`, message: `odd.next skips past the even node: odd moves to ${values[odd]}.` })
    next[even] = next[odd]
    even = next[even]
    push({ phase: 'rewire', activeLine: 6, why: even === -1
      ? `even.next was the odd node ${values[odd]}, which the odd chain already took, so the even chain now ends.`
      : `even.next now skips over the odd node ${values[odd]}, so the even chain moves on to ${values[even]}.`,
    message: even === -1
      ? 'even.next was taken by the odd chain, so the even chain now ends.'
      : `even.next skips past the odd node: even moves to ${values[even]}.` })
  }
  push({ phase: 'rewire', activeLine: 4,
    why: `The loop stops here because ${even === -1 ? 'the even chain ran past the last node' : `even node ${values[even]} has no next node`}, so there is no odd-even pair left to rewire.`,
    message: 'The even chain has no node left to check, so the loop stops.' })

  next[odd] = evenHead
  push({ phase: 'join', activeLine: 7, why: `Attach the saved even chain (head ${values[evenHead]}) after the last odd node ${values[odd]}. Odd positions now come first, then even positions.`, message: `Attach the saved even chain (head ${values[evenHead]}) after the last odd node.` })

  const result = listFrom(0)
  push({ phase: 'done', activeLine: 8, why: `The loop has stopped and the chains are joined, so the list now reads ${result.join(', ')}. Return the head.`, message: `Odd positions first, then even positions: ${result.join(' → ')}.`, result })
  return { input: [...values], result, frames }
}
