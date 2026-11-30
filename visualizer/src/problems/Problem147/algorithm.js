// Insertion sort on a singly linked list: the sorted prefix ends at prev, and cur is the next unsorted node.
// Official constraints: 0 <= list length <= 5 * 10^4, values in [-5000, 5000].
// Visual limits (not solver limits): at most 30 nodes, so each node fits on screen.
export const VISUAL_NODE_LIMIT = 30

export const phases = [
  { id: 'start', label: 'Start', description: 'The first node alone is sorted. prev marks the end of the sorted part and cur is the next node to place.' },
  { id: 'compare', label: 'Compare', description: 'Compare cur with prev, the last node of the sorted part.' },
  { id: 'extend', label: 'Extend sorted part', description: 'cur is not smaller than prev, so it already belongs at the end. prev moves to cur.' },
  { id: 'search', label: 'Find position', description: 'cur is smaller, so search from the dummy head for the last node that is smaller than cur.' },
  { id: 'insert', label: 'Insert', description: 'Unlink cur from the unsorted part, then splice it in after the position found.' },
  { id: 'advance', label: 'Next node', description: 'cur becomes the node after prev, the next unsorted node.' },
  { id: 'done', label: 'Complete', description: 'Return the sorted list from the dummy head.' },
]

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers, such as [4,2,1,3].')
  }
  if (!Array.isArray(values)) throw new Error('Enter a JSON array of integers.')
  if (values.length > VISUAL_NODE_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_NODE_LIMIT} nodes (the solver itself allows 5 * 10^4).`)
  if (!values.every(v => Number.isInteger(v) && Math.abs(v) <= 5000)) throw new Error('Every value must be an integer from -5000 to 5000.')
  return values
}

export function buildTrace(values) {
  const nodes = values.map((value, id) => ({ id, value, next: null }))
  nodes.forEach((node, i) => { node.next = nodes[i + 1] ?? null })
  const dummy = { id: 'dummy', value: null, next: nodes[0] ?? null }
  let prev = null
  let cur = null
  let pos = null

  const walk = () => {
    const out = []
    for (let p = dummy.next; p; p = p.next) out.push({ id: p.id, value: p.value })
    return out
  }
  // Number of nodes in the sorted prefix, which runs from the head through prev.
  const sortedCount = () => {
    if (!prev) return 0
    let count = 0
    for (let p = dummy.next; p; p = p.next) { count++; if (p === prev) break }
    return count
  }
  const frames = []
  const frame = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message,
    why: extra.why ?? '',
    compare: extra.compare ?? null,
    list: walk(),
    sortedCount: sortedCount(),
    prevId: prev?.id ?? null,
    curId: cur?.id ?? null,
    posId: pos ? pos.id : null,
  })
  const label = node => (node === dummy ? 'the dummy head' : node.value)

  if (nodes.length <= 1) {
    frame('done', 2, nodes.length ? `One value is already sorted: [${values[0]}].` : 'The list is empty, so return it unchanged.', { why: 'A list with at most one node needs no sorting.' })
  } else {
    prev = nodes[0]
    cur = nodes[0].next
    frame('start', 4, `The sorted part is ${prev.value}. The next node to place is ${cur.value}.`, { why: `We take each node and place it into the sorted part, and repeat until no unsorted node is left. A single node is always sorted, so we start from the second node, which is ${cur.value}.` })
    while (cur) {
      frame('compare', 6, `Compare ${cur.value} with the last sorted value ${prev.value}.`, { why: `Cur ${cur.value} is compared with prev ${prev.value}, the last sorted value, to see whether it is already in place.`, compare: { left: { label: 'Cur', value: cur.value }, right: { label: 'Prev', value: prev.value }, op: '>=', verdict: 'Not smaller means it is already in place; smaller means it must move.' } })
      if (cur.value >= prev.value) {
        prev = cur
        frame('extend', 7, `${cur.value} is not smaller, so it extends the sorted part.`, { why: `${cur.value} is not smaller than ${prev.value}, so it can stay where it is at the end of the sorted part.`, compare: { left: { label: 'Cur', value: cur.value }, right: { label: 'Prev', value: prev.value }, op: '>=', verdict: 'Not smaller, so it extends the sorted part.' } })
      } else {
        pos = dummy
        frame('search', 9, `${cur.value} is smaller, so search from the dummy head.`, { why: `${cur.value} is smaller than ${prev.value}, so it must move earlier. The search starts at the dummy head.`, compare: { left: { label: 'Cur', value: cur.value }, right: { label: 'Prev', value: prev.value }, op: '<', verdict: 'Smaller, so cur must be placed earlier in the list.' } })
        while (pos.next.value < cur.value) {
          frame('search', 10, `${pos.next.value} is smaller than ${cur.value}, so move past it.`, { why: `${pos.next.value} is smaller than ${cur.value}, so the insertion point is further along.`, compare: { left: { label: 'Next node', value: pos.next.value }, right: { label: 'Cur', value: cur.value }, op: '<', verdict: 'Smaller, so keep walking.' } })
          pos = pos.next
        }
        frame('search', 10, `${pos.next.value} is not smaller than ${cur.value}, so insert after ${label(pos)}.`, { why: `${pos.next.value} is the first node not smaller than ${cur.value}, so ${cur.value} goes before it.`, compare: { left: { label: 'Next node', value: pos.next.value }, right: { label: 'Cur', value: cur.value }, op: '>=', verdict: 'Not smaller, so insert cur before this node.' } })
        prev.next = cur.next
        cur.next = pos.next
        pos.next = cur
        frame('insert', 12, `${cur.value} is spliced in after ${label(pos)}.`, { why: `Pointers are rewired so ${cur.value} sits after ${label(pos)}, and the rest of the list stays linked.` })
        pos = null
      }
      cur = prev.next
      if (cur) frame('advance', 13, `The next unsorted node is ${cur.value}.`, { why: `prev.next is ${cur.value}, the next node that still needs placing.` })
    }
  }
  cur = null
  prev = null
  const result = walk().map(node => node.value)
  frames.push({ phase: 'done', activeLine: 14, message: `Return [${result.join(', ')}].`, why: 'The loop stops here because cur is empty, so every node has been placed and the sorted list is ready.', compare: null, list: walk(), sortedCount: result.length, prevId: null, curId: null, posId: null })
  return { input: values, result, frames }
}

export const code = [
  'FUNCTION insertionSortList(head)',
  '  IF head is empty or has one node THEN RETURN head',
  '  dummy ← new node whose next is head',
  '  prev ← head;  cur ← head.next',
  '  WHILE cur is not empty',
  '    IF cur.value ≥ prev.value THEN',
  '      prev ← cur',
  '    ELSE',
  '      pos ← dummy',
  '      WHILE pos.next.value < cur.value: pos ← pos.next',
  '      unlink cur: prev.next ← cur.next',
  '      cur.next ← pos.next;  pos.next ← cur',
  '    cur ← prev.next',
  '  RETURN dummy.next',
]

export const python = `def insertion_sort_list(head):
    if not head or not head.next:
        return head
    dummy = ListNode(0, head)
    prev, cur = head, head.next
    while cur:
        if cur.val >= prev.val:
            prev = cur
        else:
            pos = dummy
            while pos.next.val < cur.val:
                pos = pos.next
            prev.next = cur.next
            cur.next = pos.next
            pos.next = cur
        cur = prev.next
    return dummy.next`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 13, 12: 14, 13: 16, 14: 17 }
