export function parseInput(text) {
  const values = JSON.parse(text)
  if (!Array.isArray(values) || values.length < 1 || values.length > 100 || values.some(v => !Number.isInteger(v) || v < 1 || v > 100)) {
    throw new Error('Enter a JSON array of 1–100 integers (list node values), each between 1 and 100.')
  }
  return values
}

import { createListTracker } from '../../components/shared/listPointerModel.js'

export function buildTrace(values) {
  const n = values.length
  const table = Object.fromEntries(values.map((val, i) => [i, { val, next: i + 1 < n ? i + 1 : null }]))
  const tracker = createListTracker()
  const view = (slow, fast) => tracker.snapshot(table, 0, [{ label: 'slow', nodeId: slow }, { label: 'fast', nodeId: fast < n ? fast : null }], [slow], { title: 'Pointers (slow = slow.next, fast = fast.next.next)' })
  let slow = 0
  let fast = 0
  const frames = [{
    phase: 'start', slow, fast, view: view(slow, fast), activeLine: L('set slow and fast'),
    message: 'Both pointers start at the head. fast will move twice as quickly as slow.',
    why: 'We move the pointers and repeat until fast runs off the end of the list. Both start at the head, so the gap between them is zero.',
    pythonLine: 11,
  }]
  while (fast < n && fast + 1 < n) {
    frames.push({
      phase: 'check', slow, fast, view: view(slow, fast), activeLine: L('while fast is not empty'),
      message: `fast is at node ${fast} and fast.next exists, so the pointers can advance.`,
      why: `fast is at node ${fast} and has ${n - fast - 1} node(s) after it, so it can jump two more. The loop continues.`,
      compare: { left: { label: 'Nodes after fast', value: n - fast - 1 }, right: { label: 'Needed for a double step', value: 1 }, op: '>=', verdict: 'Enough nodes remain, so both pointers move.' },
      pythonLine: 12,
    })
    slow += 1
    fast += 2
    frames.push({
      phase: 'advance', slow, fast, view: view(slow, fast), activeLine: L('move slow forward one node'),
      message: `slow moves to node ${slow}; fast jumps two nodes to ${fast < n ? `node ${fast}` : 'null'}. slow has travelled half as far as fast.`,
      why: `slow moves one node and fast moves two, so fast always covers twice the distance of slow. Now slow is at ${slow} and fast is at ${fast < n ? fast : 'null'}.`,
      pythonLine: 13,
    })
  }
  frames.push({
    phase: 'check', slow, fast, view: view(slow, fast), activeLine: L('while fast is not empty'),
    message: fast >= n ? 'fast is null, so the list had even length and slow is the second middle node.' : `fast is on the last node (fast.next is null), so slow is the exact middle.`,
    why: `The loop stops here because fast can no longer advance two nodes. ${fast >= n ? 'fast is past the end, so the list has even length.' : 'fast is on the last node, so the list has odd length.'}`,
    compare: { left: { label: 'fast index', value: fast }, right: { label: 'List length', value: n }, op: '>=', verdict: fast >= n ? 'fast is null, so slow is the second middle node.' : 'fast is on the last node, so slow is the exact middle.' },
    pythonLine: 12,
  })
  const result = values.slice(slow)
  frames.push({
    phase: 'done', slow, fast, view: view(slow, fast), activeLine: L('return slow'),
    message: `Return the node at index ${slow}; the returned list is [${result.join(', ')}].`,
    why: `slow is the answer, so we return the list starting from index ${slow}.`,
    pythonLine: 19,
  })
  return { input: [...values], result, frames }
}

export const code = `set slow and fast to the head
while fast is not empty and fast.next is not empty, do
  move slow forward one node
  move fast forward two nodes
end while
return slow, which is the middle node (the second middle node for an even length)`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def middle_of_list(head):
    first = None
    for v in reversed(head):
        first = ListNode(v, first)
    slow = fast = first
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    out = []
    while slow:
        out.append(slow.val)
        slow = slow.next
    return out
`
