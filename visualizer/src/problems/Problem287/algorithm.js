// Floyd's cycle detection on the implicit linked list where index i points to nums[i].
// Input text: a JSON array nums with length n + 1, where every value is in 1..n.
// Official constraints: length n + 1 with 1 <= nums[i] <= n, exactly one value repeated
// (checked by parseInput). Cached statement text confirms these; the upper bound on n is
// not enforced here because the cached text is split by markup and was not fully confirmed.

export const phases = [
  { id: 'init', label: 'Start', description: 'Both pointers start at nums[0].' },
  { id: 'advance', label: 'Move pointers', description: 'Slow moves one step; fast moves two steps.' },
  { id: 'meet', label: 'Check meeting', description: 'If the pointers are equal, they are inside the cycle.' },
  { id: 'reset', label: 'Find entrance', description: 'Move slow back to nums[0]; fast stays where the pointers met.' },
  { id: 'walk', label: 'Walk one step', description: 'Both pointers move one step; they meet again at the cycle entrance.' },
  { id: 'done', label: 'Duplicate', description: 'The pointers meet at the entrance, which is the duplicated value.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers.')
  }
  if (!Array.isArray(nums) || nums.length < 2) throw new Error('nums must be an array with at least two values.')
  if (!nums.every(Number.isInteger)) throw new Error('Every value must be an integer.')
  const n = nums.length - 1
  if (!nums.every(value => value >= 1 && value <= n)) throw new Error(`Every value must be between 1 and ${n}.`)
  const counts = new Map()
  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  const repeated = [...counts.values()].filter(count => count >= 2).length
  if (repeated !== 1) throw new Error('Exactly one value must appear two or more times.')
  return nums
}

export function buildTrace(nums) {
  const frames = []
  let slow = nums[0]
  let fast = nums[0]
  let cycleFound = false
  const emit = (phase, activeLine, message, why, compare = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    nums: [...nums],
    slow,
    fast,
    cycleFound,
    result: null,
  })

  emit('init', 3, `Both pointers start at nums[0] = ${nums[0]}.`,
    `We do this step and repeat it until the slow and fast pointers meet. Both pointers start at nums[0] = ${nums[0]}, because that is where the chain of jumps begins.`)
  for (;;) {
    slow = nums[slow]
    emit('advance', 5, `Slow moves one step to ${slow}.`, `Slow takes one jump: it moves to nums[${frames.at(-1).slow}] = ${slow}.`)
    fast = nums[nums[fast]]
    emit('advance', 6, `Fast moves two steps to ${fast}.`, `Fast takes two jumps in one turn, so it ends at ${fast}. It is faster than slow, so inside a cycle it catches up.`)
    cycleFound = slow === fast
    emit('meet', 7, cycleFound ? `Both pointers are at ${slow}: they meet inside the cycle.` : `Slow ${slow} and fast ${fast} differ: keep going.`,
      cycleFound
        ? `The loop stops here because slow and fast are both at ${slow}. Two pointers that meet in a cycle must be on the same spot, so the cycle has been found.`
        : `Slow and fast are not on the same index yet, so the loop must keep moving them.`,
      { left: { label: 'Slow', value: slow }, right: { label: 'Fast', value: fast }, op: cycleFound ? '=' : '≠', verdict: cycleFound ? 'They meet, so the loop stops.' : 'They differ, so keep moving.' })
    if (cycleFound) break
  }

  slow = nums[0]
  emit('reset', 8, `Move slow back to nums[0] = ${slow}; fast stays at ${fast}.`,
    `Now we find the entrance of the cycle. Slow goes back to nums[0] = ${slow}, and fast stays at ${fast}, the meeting point. Both now move one step at a time, so they meet again at the entrance.`)
  while (slow !== fast) {
    slow = nums[slow]
    emit('walk', 10, `Slow moves one step to ${slow}.`, `Slow moves one step to nums[${frames.at(-1).slow}] = ${slow}. Both pointers now move one step each turn.`)
    fast = nums[fast]
    emit('walk', 11, `Fast moves one step to ${fast}.`, `Fast also moves one step, to ${fast}. The loop keeps going while the two pointers are on different indexes.`,
      { left: { label: 'Slow', value: slow }, right: { label: 'Fast', value: fast }, op: slow === fast ? '=' : '≠', verdict: slow === fast ? 'They meet at the entrance, so the loop stops.' : 'They differ, so keep walking.' })
  }
  cycleFound = true
  frames.push({ ...frames.at(-1), phase: 'done', activeLine: 12, message: `Both pointers meet at ${slow}: the duplicate is ${slow}.`,
    why: `The loop stops here because slow and fast are both at ${slow}. That index is where the cycle begins, and it is the value that appears twice: ${slow}.`,
    compare: { left: { label: 'Slow', value: slow }, right: { label: 'Fast', value: fast }, op: '=', verdict: 'Both pointers agree, so this value is the duplicate.' },
    slow, fast, result: slow })
  return { input: nums, result: slow, frames }
}

export const code = [
  'FUNCTION findDuplicate(nums)',
  '  slow ← nums[0]',
  '  fast ← nums[0]',
  '  REPEAT',
  '    slow ← nums[slow]',
  '    fast ← nums[nums[fast]]',
  '  UNTIL slow = fast',
  '  slow ← nums[0]',
  '  WHILE slow ≠ fast',
  '    slow ← nums[slow]',
  '    fast ← nums[fast]',
  '  RETURN slow',
]

export const python = `def find_duplicate(nums):
    slow = nums[0]
    fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow`

// Pseudocode line -> Python line (1-based), for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13 }
