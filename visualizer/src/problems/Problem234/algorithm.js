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
    leftIndex: null, rightIndex: null, match: null, result: null, ...fields,
  })

  let slow = 0
  let fast = 0
  snap({ phase: 'start', activeLine: 2, slow, fast, message: 'slow and fast both start on the head (index 0).' })

  while (fast < n && fast + 1 < n) {
    slow += 1
    fast += 2
    const fastText = fast < n ? `index ${fast}` : 'past the tail (null)'
    snap({ phase: 'middle', activeLine: 4, slow, fast: fast < n ? fast : null,
      message: `slow moves one node to index ${slow}; fast moves two nodes to ${fastText}.` })
  }

  const mid = slow
  snap({ phase: 'middle', activeLine: 3, slow, fast: fast < n ? fast : null, mid,
    message: `fast ${fast < n ? 'has no next node' : 'is null'}, so stop. slow at index ${mid} starts the second half.` })

  snap({ phase: 'reverse', activeLine: 5, slow, mid, reversed: [],
    message: `prev is null and cur is index ${mid} (${nums[mid]}).` })
  for (let k = mid; k < n; k++) {
    const pointsTo = k === mid ? 'null' : String(nums[k - 1])
    snap({ phase: 'reverse', activeLine: 7, slow, mid, reversed: nums.slice(mid, k + 1).reverse(),
      message: `Node ${nums[k]} (index ${k}) now points back to ${pointsTo}; cur moves on.` })
  }
  const reversed = nums.slice(mid).reverse()
  snap({ phase: 'reverse', activeLine: 6, slow, mid, reversed: [...reversed],
    message: 'cur is null, so the second half is fully reversed.' })

  snap({ phase: 'compare', activeLine: 8, mid, reversed: [...reversed], leftIndex: 0, rightIndex: 0,
    message: `left starts at the head (${nums[0]}); right starts at the reversed half (${reversed[0]}).` })
  for (let i = 0; i < reversed.length; i++) {
    const match = nums[i] === reversed[i]
    snap({ phase: 'compare', activeLine: 10, mid, reversed: [...reversed], leftIndex: i, rightIndex: i, match,
      message: match ? `${nums[i]} equals ${reversed[i]}: keep comparing.` : `${nums[i]} differs from ${reversed[i]}: not a palindrome.` })
    if (!match) {
      snap({ phase: 'done', activeLine: 10, mid, reversed: [...reversed], leftIndex: i, rightIndex: i, match: false, result: false,
        message: 'Return false.' })
      return { input: nums, result: false, frames }
    }
    const nextRight = i + 1 < reversed.length ? i + 1 : null
    snap({ phase: 'compare', activeLine: 11, mid, reversed: [...reversed], leftIndex: i + 1, rightIndex: nextRight, match: true,
      message: nextRight === null ? 'Both walks are finished.' : `Advance left to index ${i + 1} and right to reversed index ${nextRight}.` })
  }
  snap({ phase: 'compare', activeLine: 9, mid, reversed: [...reversed], leftIndex: reversed.length, rightIndex: null, match: true,
    message: 'right is null: every compared pair matched.' })
  snap({ phase: 'done', activeLine: 12, mid, reversed: [...reversed], leftIndex: null, rightIndex: null, match: true, result: true,
    message: 'Return true: the list is a palindrome.' })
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
