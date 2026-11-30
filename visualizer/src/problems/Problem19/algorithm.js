// Two pointers with a fixed gap. A dummy node sits before the head. fast starts n+1 nodes
// ahead of slow; both then move one node at a time until fast passes the last node. slow
// then rests on the predecessor of the node that must be removed.
//
// Positions: -1 is the dummy node, 0..L-1 are list nodes, L is null (past the last node).

export const phases = [
  { id: 'init', label: 'Dummy node', description: 'Place a dummy node before the head so the head can be removed like any other node.' },
  { id: 'pointers_init', label: 'Pointers at dummy', description: 'fast and slow both start on the dummy node.' },
  { id: 'fast_advance', label: 'Gap of n+1', description: 'Move fast n+1 nodes ahead of slow, so the gap between them stays fixed from now on.' },
  { id: 'fast_step', label: 'Fast step', description: 'Move fast one node forward while the gap is being created.' },
  { id: 'gap_ready', label: 'Check fast', description: 'While fast is not null, both pointers move. If fast is already null, slow is in place.' },
  { id: 'both_advance', label: 'Move both', description: 'Move fast and slow one node forward together, so the gap does not change.' },
  { id: 'found_target', label: 'Predecessor found', description: 'fast is null, so slow is on the node before the target.' },
  { id: 'removing', label: 'Unlink target', description: 'Point slow.next past the target node, removing it from the chain.' },
  { id: 'done', label: 'Return', description: 'Return dummy.next, which is the head of the updated list.' },
]

// Official constraints: 1 to 30 nodes, and 1 <= n <= number of nodes. Node values are integers.
export function parseInput(text) {
  const parts = String(text ?? '').split(';').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Format: [array]; n')
  let values
  try {
    values = JSON.parse(parts[0])
  } catch {
    throw new Error('The list must be a JSON array of integers, such as [1,2,3].')
  }
  if (!Array.isArray(values)) throw new Error('The list must be a JSON array.')
  if (values.length < 1 || values.length > 30) throw new Error('The list needs 1 to 30 nodes.')
  if (!values.every(Number.isInteger)) throw new Error('Every node value must be an integer.')
  if (!/^-?\d+$/.test(parts[1])) throw new Error('n must be a whole number.')
  const n = Number(parts[1])
  if (n < 1 || n > values.length) throw new Error('n must satisfy 1 <= n <= list length.')
  return { values, n }
}

export function buildTrace({ values, n }) {
  const length = values.length
  const target = length - n
  const frames = []
  const at = position => position >= length ? 'null (past the last node)' : `position ${position} (value ${values[position]})`
  const push = fields => frames.push({
    values: [...values],
    n,
    target,
    fast: null,
    slow: null,
    removed: null,
    result: null,
    ...fields,
  })

  push({
    phase: 'init', activeLine: 2, why: `Position ${target} (value ${values[target]}) needs a predecessor, and the dummy provides one even when it is the head.`,
    message: `Target: position ${target} from the front, value ${values[target]}. Its predecessor is ${target === 0 ? 'the dummy node' : `position ${target - 1}`}.`,
  })
  let fast = -1
  let slow = -1
  push({ phase: 'pointers_init', activeLine: 3, why: 'Both pointers start together so that the gap between them can be measured.', fast, slow, message: 'fast and slow both start on the dummy node.' })
  push({ phase: 'fast_advance', activeLine: 4, why: `Moving fast ${n + 1} steps first creates a fixed gap, so fast reaches the end when slow reaches the predecessor.`, fast, slow, message: `Advance fast ${n + 1} times, so it runs n+1 = ${n + 1} nodes ahead of slow.` })
  for (let step = 0; step < n + 1; step++) {
    fast += 1
    const gap = fast - slow
    push({ phase: 'fast_step', activeLine: 4, why: `Step ${step + 1} of ${n + 1}: fast moves onto ${at(fast)}, so the gap to slow grows to ${gap}.`, compare: { left: { label: 'Gap', value: gap }, right: { label: 'Required gap n+1', value: n + 1 }, op: gap < n + 1 ? '<' : '=', verdict: gap < n + 1 ? 'The gap is still short, so fast keeps moving alone.' : 'The gap is complete, so the first phase ends.' }, fast, slow, message: `fast moves to ${at(fast)}.` })
  }
  push({
    phase: 'gap_ready', activeLine: 5, why: `fast is at position ${fast}, so ${fast >= length ? 'the walk has nothing left to run' : 'the walk still has nodes to cover'}.`, compare: { left: { label: 'fast position', value: fast }, right: { label: 'Past last node', value: length }, op: fast >= length ? '>=' : '<', verdict: fast >= length ? 'fast is past the end, so the loop is skipped.' : 'fast is still on a node, so the loop runs.' }, fast, slow,
    message: fast >= length ? 'fast is already null, so the loop does not run.' : `fast is on ${at(fast)}, not null, so both pointers move.`,
  })
  while (fast < length) {
    fast += 1
    slow += 1
    push({ phase: 'both_advance', activeLine: 6, why: `Both pointers move one node, so the gap stays ${fast - slow}: slow now sits on ${at(slow)}, fast on ${at(fast)}.`, compare: { left: { label: 'Gap now', value: fast - slow }, right: { label: 'Gap before', value: n + 1 }, op: '=', verdict: 'The gap is unchanged, so slow still ends on the predecessor.' }, fast, slow, message: `Move both: fast to ${at(fast)}, slow to ${at(slow)}.` })
  }
  push({
    phase: 'found_target', activeLine: 5, why: `fast is null, so slow at ${slow < 0 ? 'the dummy' : `position ${slow}`} is exactly one node before target position ${target}.`, compare: { left: { label: 'Node after slow', value: slow + 1 }, right: { label: 'Target', value: target }, op: '=', verdict: 'Equal, so slow is on the predecessor.' }, fast, slow,
    message: `fast is null, so slow stays on ${slow < 0 ? 'the dummy node' : `position ${slow}`}. The node after slow is position ${slow + 1}, the target.`,
  })
  const result = values.filter((_, index) => index !== target)
  push({
    phase: 'removing', activeLine: 7, why: `Relinking slow past position ${target} drops value ${values[target]} from the chain.`, fast, slow, removed: target, result,
    message: `Set slow.next to slow.next.next. Position ${target} (value ${values[target]}) is unlinked.`,
  })
  push({
    phase: 'done', activeLine: 8, why: `Returning dummy.next gives a list of ${result.length} node(s) with the target removed.`, removed: target, result,
    message: `Return dummy.next: ${result.length ? `[${result.join(', ')}]` : 'an empty list'}.`,
  })
  return { input: { values, n }, result, frames }
}

export const code = [
  'FUNCTION removeNthFromEnd(head, n)',
  '  dummy ← new node whose next is head',
  '  fast ← dummy; slow ← dummy',
  '  REPEAT n + 1 TIMES: fast ← fast.next',
  '  WHILE fast is not null',
  '    fast ← fast.next; slow ← slow.next',
  '  slow.next ← slow.next.next',
  '  RETURN dummy.next',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 11, 6: 12, 7: 14, 8: 15 }
