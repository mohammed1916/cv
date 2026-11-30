// One pass over a sorted singly linked list: when a node repeats its successor's value, bypass the successor.
// The list is modelled as an array of values; `current` is the node index in that array.
// Official constraints (checked by parseInput): 0 <= length <= 300, integers -100..100, sorted non-decreasing.
// Visual limit (labelled, not a solver limit): the scene shows at most 60 nodes.
// Behaviour change: unsorted input is rejected with an error instead of being sorted silently.

export const OFFICIAL_MAX_LENGTH = 300
export const VISUAL_LIMIT = 60
const VALUE_LIMIT = 100

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with current at the head. An empty list has nothing to remove.' },
  { id: 'compare', label: 'Compare', description: 'Compare current with its next node while a next node exists.' },
  { id: 'remove', label: 'Bypass duplicate', description: 'The next node repeats the current value, so link current past it. current stays where it is.' },
  { id: 'advance', label: 'Advance', description: 'The values differ, so move current to its next node.' },
  { id: 'done', label: 'Complete', description: 'No node has a repeated successor, so the list is de-duplicated.' },
]

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers in ascending order, for example [1,1,2].')
  }
  if (!Array.isArray(values)) throw new Error('The list must be a JSON array.')
  if (values.length > OFFICIAL_MAX_LENGTH) throw new Error(`The list may have at most ${OFFICIAL_MAX_LENGTH} nodes.`)
  if (values.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene shows at most ${VISUAL_LIMIT} nodes.`)
  if (!values.every(value => Number.isInteger(value) && Math.abs(value) <= VALUE_LIMIT)) {
    throw new Error(`Every value must be an integer from -${VALUE_LIMIT} to ${VALUE_LIMIT}.`)
  }
  if (values.some((value, index) => index > 0 && value < values[index - 1])) {
    throw new Error('The list must be sorted in ascending order.')
  }
  return values
}

export function buildTrace(input) {
  const nodes = [...input]
  const frames = []
  const emit = fields => frames.push({ current: -1, removed: null, why: null, compare: null, ...fields, nodes: [...nodes] })

  let current = nodes.length ? 0 : -1
  emit({ phase: 'init', activeLine: 2, current, why: `The head holds ${nodes.length ? nodes[0] : 'nothing'}, so the scan begins at the first node.`,
    message: nodes.length ? 'Start at the head of the sorted list.' : 'The list is empty, so there is nothing to remove.' })

  while (current >= 0 && current < nodes.length - 1) {
    const next = current + 1
    emit({ phase: 'compare', activeLine: 5, current, next,
      why: `Node ${current} holds ${nodes[current]} and node ${next} holds ${nodes[next]}. In a sorted list a repeat must sit right beside its match, so this pair is the one to test.`,
      compare: { left: { label: `node ${current}`, value: nodes[current] }, right: { label: `node ${next}`, value: nodes[next] }, op: nodes[current] === nodes[next] ? '=' : '≠', verdict: nodes[current] === nodes[next] ? 'Equal, so the next node is a duplicate.' : 'Different, so move on.' },
      message: `Compare node ${current} (${nodes[current]}) with its next node (${nodes[next]}).` })
    if (nodes[current] === nodes[next]) {
      const removed = nodes[next]
      nodes.splice(next, 1)
      emit({ phase: 'remove', activeLine: 6, current, removed,
        why: `Node ${next} repeats ${removed}, which node ${current} already holds. Keeping it would add nothing, so it is bypassed.`,
        compare: { left: { label: `node ${current}`, value: removed }, right: { label: 'removed node', value: removed }, op: '=', verdict: 'Equal values, so the duplicate is bypassed.' },
        message: `${removed} repeats the current value, so bypass that node. current stays at ${current} to compare the new next node.` })
    } else {
      current += 1
      emit({ phase: 'advance', activeLine: 7, current,
        why: `Node ${current} holds ${nodes[current]}, which is new after ${nodes[current - 1]}. It becomes the current node so later repeats of it are found.`,
        compare: { left: { label: `node ${current - 1}`, value: nodes[current - 1] }, right: { label: `node ${current}`, value: nodes[current] }, op: '≠', verdict: 'Different values, so current advances.' },
        message: `The values differ, so move current to node ${current}.` })
    }
  }

  emit({ phase: 'done', activeLine: 8, current: -1, why: `The list now reads [${nodes.join(', ')}] with no adjacent equal pair, so nothing else needs removing.`,
    message: `Done. The de-duplicated list is [${nodes.join(', ')}].` })
  return { input: [...input], result: [...nodes], frames }
}

export const code = [
  'FUNCTION deleteDuplicates(head)',
  '  current ← head',
  '  WHILE current ≠ null AND current.next ≠ null',
  '    (compare current.val with current.next.val)',
  '    IF current.val = current.next.val THEN',
  '      current.next ← current.next.next',
  '    ELSE current ← current.next',
  '  RETURN head',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def delete_duplicates(head):
    current = head
    while current and current.next:
        if current.val == current.next.val:
            current.next = current.next.next
        else:
            current = current.next
    return head`

// Pseudocode line -> Python line. Pseudocode lines 4 and 5 both map to the Python `if` on line 9.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 9, 6: 10, 7: 12, 8: 13 }
