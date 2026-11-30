// Palindrome check on a singly linked list, traced on an array of node values.
// Phases: find the middle with slow/fast pointers, reverse the second half, compare both halves.

export const phases = [
  { id: 'start', label: 'Start', description: 'Put slow and fast on the head.' },
  { id: 'middle', label: 'Find middle', description: 'Advance slow one node and fast two nodes until fast can go no further.' },
  { id: 'reverse', label: 'Reverse second half', description: 'Re-point each node of the second half at the node before it.' },
  { id: 'compare', label: 'Compare halves', description: 'Walk the first half and the reversed second half together and compare values.' },
  { id: 'done', label: 'Complete', description: 'Return the answer.' },
]

// Official constraints: 1 <= node count <= 10^5 and 0 <= value <= 9 (checked against the local statement archive).
// Visual limit: at most 12 nodes so every pointer stays on screen. The solver itself has no such cap.
export const VISUAL_MAX_NODES = 12

export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the node values as a JSON array of integers, for example [4, 9, 4].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array of node values.')
  if (values.length < 1) throw new Error('The list needs at least one node.')
  if (values.length > VISUAL_MAX_NODES) throw new Error(`Visual limit: at most ${VISUAL_MAX_NODES} nodes. The official limit is far larger.`)
  if (!values.every(value => Number.isInteger(value))) throw new Error('Every node value must be an integer.')
  return values
}

export function buildTrace(input) {
  const nums = [...input]
  const n = nums.length
  const frames = []
  const snap = fields => frames.push({
    values: [...nums], slow: null, fast: null, mid: null, reversed: [],
    leftIndex: null, rightIndex: null, match: null, result: null, why: '', compare: null, ...fields,
  })

  let slow = 0
  let fast = 0
  snap({ phase: 'start', activeLine: 2, slow, fast, message: 'slow and fast both start on the head (index 0).',
    why: `We move slow one node and fast two nodes, and repeat that until fast reaches the end. Then we reverse the second half and compare it with the first half node by node. Both pointers start on the head, index 0 (value ${nums[0]}).` })

  while (fast < n && fast + 1 < n) {
    slow += 1
    fast += 2
    const fastText = fast < n ? `index ${fast}` : 'past the tail (null)'
    snap({ phase: 'middle', activeLine: 4, slow, fast: fast < n ? fast : null,
      message: `slow moves one node to index ${slow}; fast moves two nodes to ${fastText}.`,
      why: `slow steps from index ${slow - 1} to index ${slow}, and fast jumps two nodes, to ${fastText}. Fast can jump only while it has a node after the next one, so this loop keeps going.` })
  }

  const mid = slow
  snap({ phase: 'middle', activeLine: 3, slow, fast: fast < n ? fast : null, mid,
    message: `fast ${fast < n ? 'has no next node' : 'is null'}, so stop. slow at index ${mid} starts the second half.`,
    why: `The loop stops here because fast has no next node to step over: ${fast < n ? `it sits on index ${fast}, the last node` : 'it is already past the tail'}. Slow at index ${mid} (value ${nums[mid]}) marks the start of the second half.`,
    compare: { left: { label: 'Nodes after fast', value: Math.max(0, n - 1 - fast) }, right: { label: 'Needed to step fast', value: 1 }, op: '<', verdict: 'Fast cannot step, so the middle is found.' } })

  snap({ phase: 'reverse', activeLine: 5, slow, mid, reversed: [],
    message: `prev is null and cur is index ${mid} (${nums[mid]}).`,
    why: `We reverse the second half, starting at index ${mid}. prev starts as null, so the first node we re-point will end the reversed list.` })
  for (let k = mid; k < n; k++) {
    const pointsTo = k === mid ? 'null' : String(nums[k - 1])
    const afterText = k + 1 < n ? `cur moves on to index ${k + 1} (${nums[k + 1]})` : 'cur moves on to null'
    snap({ phase: 'reverse', activeLine: 7, slow, mid, reversed: nums.slice(mid, k + 1).reverse(),
      message: `Node ${nums[k]} (index ${k}) now points back to ${pointsTo}; cur moves on.`,
      why: `Node ${nums[k]} (index ${k}) is re-pointed to ${pointsTo}, so it now points backwards. prev moves onto it, and ${afterText}.` })
  }
  const reversed = nums.slice(mid).reverse()
  snap({ phase: 'reverse', activeLine: 6, slow, mid, reversed: [...reversed],
    message: 'cur is null, so the second half is fully reversed.',
    why: `The loop stops here because cur is null: every node of the second half has been re-pointed. prev now holds the new head of the reversed half, value ${reversed[0]}.` })

  snap({ phase: 'compare', activeLine: 8, mid, reversed: [...reversed], leftIndex: 0, rightIndex: 0,
    message: `left starts at the head (${nums[0]}); right starts at the reversed half (${reversed[0]}).`,
    why: `Left starts at the head (${nums[0]}) and right starts at the reversed half (${reversed[0]}). We compare one pair, then move both walks one node ahead.` })
  for (let i = 0; i < reversed.length; i++) {
    const match = nums[i] === reversed[i]
    snap({ phase: 'compare', activeLine: 10, mid, reversed: [...reversed], leftIndex: i, rightIndex: i, match,
      message: match ? `${nums[i]} equals ${reversed[i]}: keep comparing.` : `${nums[i]} differs from ${reversed[i]}: not a palindrome.`,
      why: `At position ${i}, left holds ${nums[i]} and right holds ${reversed[i]}. A palindrome needs every such pair to match.`,
      compare: { left: { label: 'Left value', value: nums[i] }, right: { label: 'Right value', value: reversed[i] }, op: match ? '=' : '≠', verdict: match ? 'Equal, so keep comparing.' : 'Different, so this is not a palindrome.' } })
    if (!match) {
      snap({ phase: 'done', activeLine: 10, mid, reversed: [...reversed], leftIndex: i, rightIndex: i, match: false, result: false,
        message: 'Return false.',
        why: `The loop stops here because left ${nums[i]} differs from right ${reversed[i]} at position ${i}. One mismatch is enough to prove the list is not a palindrome, so the answer is false.` })
      return { input: nums, result: false, frames }
    }
    const nextRight = i + 1 < reversed.length ? i + 1 : null
    snap({ phase: 'compare', activeLine: 11, mid, reversed: [...reversed], leftIndex: i + 1, rightIndex: nextRight, match: true,
      message: nextRight === null ? 'Both walks are finished.' : `Advance left to index ${i + 1} and right to reversed index ${nextRight}.`,
      why: nextRight === null
        ? `Both walks move one node ahead. Right has no node after position ${i}, so the comparison is complete.`
        : `Both walks move one node ahead. Left goes to index ${i + 1}, and right goes to reversed index ${nextRight}.` })
  }
  snap({ phase: 'compare', activeLine: 9, mid, reversed: [...reversed], leftIndex: reversed.length, rightIndex: null, match: true,
    message: 'right is null: every compared pair matched.',
    why: `The loop stops here because right is null: the reversed half has no more nodes to compare, and every pair matched.`,
    compare: { left: { label: 'Right walk position', value: reversed.length }, right: { label: 'Second half length', value: reversed.length }, op: '=', verdict: 'Right has reached null, so the loop ends.' } })
  snap({ phase: 'done', activeLine: 12, mid, reversed: [...reversed], leftIndex: null, rightIndex: null, match: true, result: true,
    message: 'Return true: the list is a palindrome.',
    why: 'The loop stops here because every pair matched and right is null. The list reads the same both ways, so the answer is true.' })
  return { input: nums, result: true, frames }
}

export const code = [
  'FUNCTION isPalindrome(head)',
  '  slow ← head; fast ← head',
  '  WHILE fast ≠ null AND fast.next ≠ null',
  '    slow ← slow.next; fast ← fast.next.next',
  '  prev ← null; cur ← slow',
  '  WHILE cur ≠ null',
  '    nxt ← cur.next; cur.next ← prev; prev ← cur; cur ← nxt',
  '  left ← head; right ← prev',
  '  WHILE right ≠ null',
  '    IF left.val ≠ right.val THEN RETURN false',
  '    left ← left.next; right ← right.next',
  '  RETURN true',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def is_palindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev, cur = None, slow
    while cur:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next
    return True`

// Pseudocode line -> Python line (1-based) for every line a frame highlights.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 11, 6: 12, 7: 13, 8: 17, 9: 18, 10: 19, 11: 21, 12: 23 }
