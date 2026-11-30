// Merge two sorted lists by splicing. Two heads are compared; the smaller node is attached to
// the tail and its list advances. When one list runs out, the rest of the other list is already
// sorted and is attached as one block.
//
// Positions: l1 and l2 are indices of the current head in each list; a value equal to the list
// length means that head is null.

export const phases = [
  { id: 'init', label: 'Dummy tail', description: 'Create a dummy node and point tail at it. Both heads start at the first node.' },
  { id: 'while_check', label: 'Both heads exist', description: 'The loop continues while neither list is empty.' },
  { id: 'compare', label: 'Compare heads', description: 'Compare the two current values. Ties take the node from list2.' },
  { id: 'append_l1', label: 'Attach list1 node', description: 'The smaller head from list1 becomes tail.next.' },
  { id: 'advance_l1', label: 'Advance list1', description: 'Move the list1 head to its next node.' },
  { id: 'append_l2', label: 'Attach list2 node', description: 'The head from list2 becomes tail.next.' },
  { id: 'advance_l2', label: 'Advance list2', description: 'Move the list2 head to its next node.' },
  { id: 'advance_tail', label: 'Advance tail', description: 'The tail moves onto the node just attached.' },
  { id: 'while_end', label: 'One list ended', description: 'One list is empty, so the loop stops.' },
  { id: 'attach_l1', label: 'Attach list1 rest', description: 'list1 still has nodes, which are already sorted, so the whole rest is attached.' },
  { id: 'attach_l2', label: 'Attach list2 rest', description: 'list1 is empty, so the remainder of list2 (possibly nothing) is attached.' },
  { id: 'done', label: 'Return', description: 'Return dummy.next, the head of the merged list.' },
]

// Official constraints: each list has 0 to 50 nodes, values are integers from -100 to 100,
// and each list is sorted in non-decreasing order.
export function parseInput(text) {
  const parts = String(text ?? '').split(';').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Format: [sorted list]; [sorted list]')
  const lists = parts.map((part, index) => {
    let values
    try {
      values = JSON.parse(part)
    } catch {
      throw new Error(`List ${index + 1} must be a JSON array of integers.`)
    }
    if (!Array.isArray(values)) throw new Error(`List ${index + 1} must be a JSON array.`)
    if (values.length > 50) throw new Error('Each list has at most 50 nodes.')
    if (!values.every(value => Number.isInteger(value) && value >= -100 && value <= 100)) {
      throw new Error('Values must be integers from -100 to 100.')
    }
    for (let k = 1; k < values.length; k++) {
      if (values[k] < values[k - 1]) throw new Error(`List ${index + 1} must be sorted in non-decreasing order.`)
    }
    return values
  })
  return { list1: lists[0], list2: lists[1] }
}

export function buildTrace({ list1, list2 }) {
  const frames = []
  const merged = []
  let l1 = 0
  let l2 = 0
  const push = fields => frames.push({
    list1, list2, l1, l2,
    merged: merged.map(entry => ({ ...entry })),
    attached: [],
    compare: null,
    ...fields,
  })
  const head = (values, index) => index < values.length ? values[index] : null

  push({ phase: 'init', activeLine: 2, message: 'Create the dummy node and set tail to it. Both heads start at the first node of their list.', why: `The lists have ${list1.length} and ${list2.length} nodes, so the dummy node gives both a shared starting point.` })
  while (l1 < list1.length && l2 < list2.length) {
    push({ phase: 'while_check', activeLine: 3, message: 'Both heads are real nodes, so the loop body runs.', why: `list1 is at index ${l1} and list2 is at index ${l2}, so both heads exist to compare.` })
    const a = list1[l1]
    const b = list2[l2]
    push({ phase: 'compare', activeLine: 4, message: `Compare list1 head ${a} with list2 head ${b}: ${a < b ? `${a} < ${b}, so take list1.` : `${a} >= ${b}, so take list2.`}`,
      why: `Comparing ${a} from list1 with ${b} from list2 decides which node joins the merged chain next.`,
      compare: { left: { label: 'List1 head', value: a }, right: { label: 'List2 head', value: b }, op: a < b ? '<' : '>=', verdict: a < b ? 'Take the list1 node.' : 'Take the list2 node.' } })
    if (a < b) {
      merged.push({ from: 'l1', idx: l1, val: a })
      push({ phase: 'append_l1', activeLine: 5, message: `tail.next = list1 node ${a}.`, why: `${a} is smaller than ${b}, so the list1 node ${a} is the next merged value.` })
      l1 += 1
      push({ phase: 'advance_l1', activeLine: 5, message: `list1 moves to ${head(list1, l1) ?? 'null'}.`, why: `list1 index ${l1} now holds ${head(list1, l1) ?? 'no node'}, the next candidate from list1.` })
    } else {
      merged.push({ from: 'l2', idx: l2, val: b })
      push({ phase: 'append_l2', activeLine: 7, message: `tail.next = list2 node ${b}.`, why: `${b} is at most ${a}, so the list2 node ${b} is the next merged value.` })
      l2 += 1
      push({ phase: 'advance_l2', activeLine: 7, message: `list2 moves to ${head(list2, l2) ?? 'null'}.`, why: `list2 index ${l2} now holds ${head(list2, l2) ?? 'no node'}, the next candidate from list2.` })
    }
    push({ phase: 'advance_tail', activeLine: 8, message: `tail moves onto ${merged.at(-1).val}.`, why: `The tail moves to ${merged.at(-1).val}, so the next attach extends the chain from there.` })
  }
  push({ phase: 'while_end', activeLine: 3, message: `${l1 >= list1.length ? 'list1' : 'list2'} is empty, so the loop stops.`, why: `${l1 >= list1.length ? 'list1' : 'list2'} has no nodes left, so every remaining value comes from the other list.` })

  if (l1 < list1.length) {
    const rest = list1.slice(l1).map((val, offset) => ({ from: 'l1', idx: l1 + offset, val }))
    merged.push(...rest)
    l1 = list1.length
    push({ phase: 'attach_l1', activeLine: 9, attached: rest, message: `list1 still has ${rest.length} sorted node${rest.length === 1 ? '' : 's'}. Attach them as one block.`, why: `The ${rest.length} remaining list1 values start at ${rest[0].val} and are already sorted, so no comparisons are needed.` })
  } else {
    const rest = list2.slice(l2).map((val, offset) => ({ from: 'l2', idx: l2 + offset, val }))
    merged.push(...rest)
    l2 = list2.length
    push({ phase: 'attach_l2', activeLine: 10, attached: rest, message: rest.length ? `list1 is empty. Attach the ${rest.length} remaining list2 node${rest.length === 1 ? '' : 's'}.` : 'list1 and list2 are both empty. tail.next is null.', why: rest.length ? `list1 is empty, so the ${rest.length} remaining list2 values, starting at ${rest[0].val}, follow in order.` : 'list1 and list2 are both empty, so nothing else needs to be attached.' })
  }
  const result = merged.map(entry => entry.val)
  push({ phase: 'done', activeLine: 11, message: `Return dummy.next: ${result.length ? `[${result.join(', ')}]` : 'an empty list'}.`, why: `The merged values are ${result.length ? result.join(', ') : 'none'}; the dummy node is skipped in the answer.` })
  return { input: { list1, list2 }, result, frames }
}

export const code = [
  'FUNCTION mergeTwoLists(list1, list2)',
  '  dummy ← new node; tail ← dummy',
  '  WHILE list1 is not null AND list2 is not null',
  '    IF list1.val < list2.val THEN',
  '      tail.next ← list1; list1 ← list1.next',
  '    ELSE',
  '      tail.next ← list2; list2 ← list2.next',
  '    tail ← tail.next',
  '  IF list1 is not null THEN tail.next ← list1',
  '  ELSE tail.next ← list2',
  '  RETURN dummy.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(list1, list2):
    dummy = ListNode()
    tail = dummy
    while list1 and list2:
        if list1.val < list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    if list1:
        tail.next = list1
    else:
        tail.next = list2
    return dummy.next`

// Pseudocode line -> Python line. Line 2 covers both dummy and tail assignments.
export const pythonLineMap = { 1: 6, 2: 7, 3: 9, 4: 10, 5: 11, 6: 13, 7: 14, 8: 16, 9: 17, 10: 19, 11: 21 }
