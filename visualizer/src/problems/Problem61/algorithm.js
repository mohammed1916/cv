// Rotate right by closing the list into a ring, then cutting the ring at the new tail.

export const phases = [
  { id: 'init', label: 'Check trivial lists', description: 'An empty or one-node list is returned unchanged.' },
  { id: 'measure', label: 'Measure length', description: 'Walk to the last node and count the nodes, so the rotation can be reduced modulo the length.' },
  { id: 'form_ring', label: 'Close the ring', description: 'Link the old tail back to the head. The list is now a ring.' },
  { id: 'locate', label: 'Find the new tail', description: 'Reduce k modulo n, then walk to the node that will become the new tail.' },
  { id: 'break_ring', label: 'Cut the ring', description: 'The node after the new tail becomes the new head; cut the link behind the new tail.' },
  { id: 'done', label: 'Complete', description: 'The list now starts at the new head.' },
]

// Official constraints: the list has 0 to 500 integers from -100 to 100, and k is a non-negative integer up to 2 * 10^9.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object with a list and k, for example {"list": [1, 2, 3], "k": 1}.')
  }
  const list = value?.list
  const k = value?.k
  if (!Array.isArray(list)) throw new Error('list must be an array of integers.')
  if (list.length > 500) throw new Error('The list may have at most 500 nodes.')
  if (!list.every(item => Number.isInteger(item) && item >= -100 && item <= 100)) {
    throw new Error('Every list value must be an integer from -100 to 100.')
  }
  if (!Number.isInteger(k) || k < 0 || k > 2_000_000_000) throw new Error('k must be an integer from 0 to 2000000000.')
  return { list: [...list], k }
}

// Builds a node chain. The last node points to the head when closed, and any node in cutAt points to null.
function chain(values, { prefix = 'n', closed = false, cutAt = -1 } = {}) {
  return values.map((val, index) => {
    let nextId = index + 1 < values.length ? `${prefix}${index + 1}` : closed ? `${prefix}0` : null
    if (index === cutAt) nextId = null
    return { id: `${prefix}${index}`, val, nextId }
  })
}

export function buildTrace({ list, k }) {
  const frames = []
  const n = list.length

  const emit = fields => frames.push({ n, k, effectiveK: null, steps: null, newTail: -1, newHead: -1, why: '', compare: null, ...fields })

  if (n <= 1) {
    emit({
      phase: 'done', activeLine: 2, nodes: chain(list), pointers: [{ label: 'head', nodeId: n ? 'n0' : null }],
      why: 'A list with fewer than two nodes has no link to rotate, so it is returned as it is.',
      compare: { left: { label: 'Node count', value: n }, right: { label: 'Two nodes needed', value: 2 }, op: '<', verdict: 'Too short to rotate, so return it.' },
      highlightedIds: [], ring: 'linear', result: [...list],
      message: n === 0 ? 'The list is empty, so there is nothing to rotate. Return null.' : 'One node cannot change when rotated. Return it unchanged.',
    })
    return { input: { list: [...list], k }, result: [...list], frames }
  }

  emit({
    phase: 'init', activeLine: 2, nodes: chain(list), pointers: [{ label: 'head', nodeId: 'n0' }],
    why: `The head ${list[0]} is checked first, since only a list with two or more nodes can change.`,
    compare: { left: { label: 'Node count', value: n }, right: { label: 'Two nodes needed', value: 2 }, op: '>=', verdict: 'Enough nodes, so rotate.' },
    highlightedIds: ['n0'], ring: 'linear', result: null,
    message: `Two or more nodes, so rotate right by k = ${k}.`,
  })

  emit({
    phase: 'measure', activeLine: 3, nodes: chain(list), count: 1,
    why: `The length is needed to reduce k = ${k}, so the list is walked once from head ${list[0]}.`,
    pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'tail', nodeId: 'n0' }],
    highlightedIds: ['n0'], ring: 'linear', result: null,
    message: 'Start the count at 1 with tail on the head.',
  })
  for (let index = 1; index < n; index++) {
    emit({
      phase: 'measure', activeLine: 5, nodes: chain(list), count: index + 1,
      why: `The tail has a next node (${list[index]}), so the walk moves on and the count rises to ${index + 1}.`,
      pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'tail', nodeId: `n${index}` }],
      highlightedIds: [`n${index}`], ring: 'linear', result: null,
      message: `Move tail to node ${list[index]} and count ${index + 1} nodes.`,
    })
  }
  emit({
    phase: 'measure', activeLine: 4, nodes: chain(list), count: n,
    why: `The last node ${list[n - 1]} has no next node, so the walk stops and the length is ${n}.`,
    pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'tail', nodeId: `n${n - 1}` }],
    highlightedIds: [`n${n - 1}`], ring: 'linear', result: null,
    message: `The tail has no next node, so n = ${n}.`,
  })

  emit({
    phase: 'form_ring', activeLine: 6, nodes: chain(list, { closed: true }), count: n,
    why: `Linking ${list[n - 1]} back to ${list[0]} makes the ${n} nodes a ring, so rotation becomes choosing a new starting point.`,
    pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'tail', nodeId: `n${n - 1}` }],
    highlightedIds: ['n0', `n${n - 1}`], ring: 'closed', result: null,
    message: `Link tail ${list[n - 1]} back to head ${list[0]}, forming a ring of ${n} nodes.`,
  })

  const effectiveK = k % n
  emit({
    phase: 'locate', activeLine: 7, nodes: chain(list, { closed: true }), count: n, effectiveK,
    why: `Rotating by ${n} lands in the same place, so only k mod ${n} matters; here k = ${k} and n = ${n}.`,
    compare: { left: { label: 'k', value: k }, right: { label: 'n', value: n }, op: k >= n ? '>=' : '<', verdict: k >= n ? 'k is at least n, so reduce it.' : 'k is already below n.' },
    pointers: [{ label: 'head', nodeId: 'n0' }], highlightedIds: [], ring: 'closed', result: null,
    message: `Reduce the rotation: k mod n = ${k} mod ${n} = ${effectiveK}.`,
  })

  const steps = n - effectiveK - 1
  emit({
    phase: 'locate', activeLine: 8, nodes: chain(list, { closed: true }), count: n, effectiveK, steps,
    why: `The new tail sits ${n} - ${effectiveK} - 1 = ${steps} steps after the head on the ring.`,
    pointers: [{ label: 'head', nodeId: 'n0' }], highlightedIds: [], ring: 'closed', result: null,
    message: `The new tail is ${steps} step(s) past the head: n - k - 1 = ${n} - ${effectiveK} - 1 = ${steps}.`,
  })

  let newTail = 0
  emit({
    phase: 'locate', activeLine: 9, nodes: chain(list, { closed: true }), count: n, effectiveK, steps, newTail,
    why: `The walk to the new tail counts ${steps} steps from head ${list[0]}, so newTail starts there.`,
    pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'newTail', nodeId: 'n0' }],
    highlightedIds: ['n0'], ring: 'closed', result: null,
    message: 'Start newTail on the head.',
  })
  emit({
    phase: 'locate', activeLine: 10, nodes: chain(list, { closed: true }), count: n, effectiveK, steps, newTail,
    why: `The walk takes exactly ${steps} steps, so the loop runs ${steps} time(s).`,
    pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'newTail', nodeId: 'n0' }],
    highlightedIds: [], ring: 'closed', result: null,
    message: `Repeat ${steps} time(s) to advance newTail.`,
  })
  for (let step = 0; step < steps; step++) {
    newTail = step + 1
    emit({
      phase: 'locate', activeLine: 11, nodes: chain(list, { closed: true }), count: n, effectiveK, steps, newTail,
      why: `Step ${step + 1} of ${steps} moves newTail from ${list[step]} to ${list[newTail]} around the ring.`,
      pointers: [{ label: 'head', nodeId: 'n0' }, { label: 'newTail', nodeId: `n${newTail}` }],
      highlightedIds: [`n${newTail}`], ring: 'closed', result: null,
      message: `Advance newTail to node ${list[newTail]} (step ${step + 1} of ${steps}).`,
    })
  }

  const newHead = (newTail + 1) % n
  emit({
    phase: 'break_ring', activeLine: 12, nodes: chain(list, { closed: true }), count: n, effectiveK, steps, newTail, newHead,
    why: `The node after newTail ${list[newTail]} is ${list[newHead]}, so it becomes the first node of the rotated list.`,
    pointers: [{ label: 'newTail', nodeId: `n${newTail}` }, { label: 'newHead', nodeId: `n${newHead}` }],
    highlightedIds: [`n${newTail}`, `n${newHead}`], ring: 'closed', result: null,
    message: `newHead = newTail.next, which is node ${list[newHead]}.`,
  })
  emit({
    phase: 'break_ring', activeLine: 13, nodes: chain(list, { closed: true, cutAt: newTail }), count: n, effectiveK, steps, newTail, newHead,
    why: `Cutting the link after ${list[newTail]} turns the ring into a straight list that ends at ${list[newTail]}.`,
    pointers: [{ label: 'newTail', nodeId: `n${newTail}` }, { label: 'newHead', nodeId: `n${newHead}` }],
    highlightedIds: [`n${newTail}`], ring: 'cut', result: null,
    message: `Cut the ring after node ${list[newTail]}: newTail.next = null.`,
  })

  const rotated = Array.from({ length: n }, (_, offset) => list[(newHead + offset) % n])
  emit({
    phase: 'done', activeLine: 14, why: `Starting from ${list[newHead]} and reading ${n} nodes in order gives [${list.map((_, i) => list[(newHead + i) % n]).join(', ')}].`, nodes: chain(rotated, { prefix: 'r' }), count: n, effectiveK, steps, newTail, newHead,
    pointers: [{ label: 'head', nodeId: 'r0' }], highlightedIds: rotated.map((_, index) => `r${index}`),
    ring: 'linear', result: rotated,
    message: `Return newHead: [${rotated.join(', ')}].`,
  })

  return { input: { list: [...list], k }, result: rotated, frames }
}

export const code = [
  'FUNCTION rotateRight(head, k)',
  '  IF head is NULL OR head.next is NULL THEN RETURN head',
  '  n ← 1, tail ← head',
  '  WHILE tail.next is not NULL',
  '    tail ← tail.next, n ← n + 1',
  '  tail.next ← head                       (close the ring)',
  '  k ← k MOD n',
  '  stepsToNewTail ← n - k - 1',
  '  newTail ← head',
  '  REPEAT stepsToNewTail TIMES',
  '    newTail ← newTail.next',
  '  newHead ← newTail.next',
  '  newTail.next ← NULL                    (cut the ring)',
  '  RETURN newHead',
]

export const python = `def rotate_right(head, k):
    if not head or not head.next:
        return head
    n, tail = 1, head
    while tail.next:
        tail = tail.next
        n += 1
    tail.next = head
    k %= n
    steps = n - k - 1
    new_tail = head
    for _ in range(steps):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    return new_head`

// Pseudocode line -> Python line for every line that a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15, 14: 16 }
