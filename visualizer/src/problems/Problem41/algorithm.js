// Cyclic placement: every value 1..n that appears in the array is moved to its home index
// (value - 1) by swapping. Afterwards the first index whose value is not i + 1 gives the answer.
export const MAX_FRAMES = 6000

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the length n and show the array before any swaps.' },
  { id: 'place', label: 'Visit index', description: 'Look at index i and try to move its value to its home slot.' },
  { id: 'check', label: 'Home check', description: 'The value must be in 1..n and must not already sit in its home slot.' },
  { id: 'swap', label: 'Swap', description: 'Exchange nums[i] with the cell at its home index.' },
  { id: 'swapped', label: 'After swap', description: 'The exchanged value is now at its home index, if it is a new one.' },
  { id: 'scan', label: 'Scan', description: 'Every index is now checked for the first position that is not i + 1.' },
  { id: 'found', label: 'Mismatch', description: 'The first index whose value differs from i + 1 gives the answer i + 1.' },
  { id: 'done', label: 'Complete', description: 'Every slot 1..n holds its value, so the answer is n + 1.' },
]

// Input text: a JSON array of integers, for example [3,4,-1,1].
// Official limits: 1 to 100000 values, each within the 32-bit signed range.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Use a JSON array of integers, for example [3,4,-1,1].')
  }
  if (!Array.isArray(values)) throw new Error('Use a JSON array of integers.')
  if (values.length < 1 || values.length > 100000) throw new Error('Use between 1 and 100000 values.')
  const low = -(2 ** 31)
  const high = 2 ** 31 - 1
  if (values.some(value => !Number.isInteger(value) || value < low || value > high)) {
    throw new Error('Each value must be an integer in the 32-bit signed range.')
  }
  return values
}

export function buildTrace(values) {
  const nums = [...values]
  const n = nums.length
  const frames = []
  let answer = null

  const push = fields => {
    if (frames.length >= MAX_FRAMES) {
      throw new Error(`Visual trace limit: more than ${MAX_FRAMES} steps. Try a shorter array.`)
    }
    frames.push({ i: -1, j: -1, phase: 'init', why: '', compare: null, ...fields, arr: [...nums], answer })
  }

  push({ activeLine: 2, message: `n = ${n}. Place each value 1..n at index value - 1 where possible.`,
    why: `Each value from 1 to ${n} has a home index one lower than itself, so every such value can be moved to its own slot.` })

  for (let i = 0; i < n; i++) {
    push({ phase: 'place', i, activeLine: 3, message: `Visit index ${i}: value ${nums[i]}.`,
      why: `Index ${i} holds ${nums[i]}. Only this index's value is considered now, so the loop moves on to the next index after it is settled.` })
    for (;;) {
      const holds = nums[i] >= 1 && nums[i] <= n
      const homeTaken = holds && nums[nums[i] - 1] === nums[i]
      const movable = holds && !homeTaken
      push({
        phase: 'check', i, activeLine: 4,
        message: movable
          ? `${nums[i]} is in 1..${n} and its home slot ${nums[i] - 1} holds ${nums[nums[i] - 1]}, so move it.`
          : `Stop at index ${i}: value ${nums[i]} is outside 1..${n} or already matches its home slot.`,
        why: holds ? `${nums[i]} is in range, and its home slot ${nums[i] - 1} holds ${nums[nums[i] - 1]}; a move is needed only if those differ.` : `${nums[i]} is outside 1..${n}, so it has no home slot and cannot be moved.`,
        compare: holds
          ? { left: { label: 'Home slot value', value: nums[nums[i] - 1] }, right: { label: 'Value', value: nums[i] }, op: homeTaken ? '=' : '≠', verdict: movable ? 'Different, so move it.' : 'Already home, so stop.' }
          : { left: { label: 'Value', value: nums[i] }, right: { label: 'Range', value: `1..${n}` }, op: 'not in', verdict: 'Out of range, so stop.' },
      })
      if (!movable) break
      const j = nums[i] - 1
      push({ phase: 'swap', i, j, activeLine: 5, message: `Swap nums[${i}] = ${nums[i]} with nums[${j}] = ${nums[j]}.`,
        why: `Swapping sends ${nums[i]} to index ${j}, its home index, where it belongs.` })
      ;[nums[i], nums[j]] = [nums[j], nums[i]]
      push({ phase: 'swapped', i, j, activeLine: 5, message: `After the swap, index ${j} holds ${nums[j]}.`,
        why: `${nums[j]} now sits at index ${j}, its home. The value that came back to index ${i} is checked again in the same loop.` })
    }
  }

  push({ phase: 'scan', activeLine: 6, message: 'Scan from index 0 for the first value that is not i + 1.',
    why: `All movable values are placed, so the first index whose value breaks the i + 1 pattern gives the answer.` })
  for (let i = 0; i < n; i++) {
    const matches = nums[i] === i + 1
    push({
      phase: 'scan', i, activeLine: 7,
      message: matches ? `nums[${i}] = ${nums[i]} matches ${i + 1}; continue.` : `nums[${i}] = ${nums[i]} does not match ${i + 1}.`,
      why: `Index ${i} should hold ${i + 1}. It holds ${nums[i]}, so ${matches ? 'this slot is correct' : 'the first mismatch has been found'}.`,
      compare: { left: { label: 'Value', value: nums[i] }, right: { label: 'Index + 1', value: i + 1 }, op: matches ? '=' : '≠', verdict: matches ? 'Matches, so continue.' : 'Mismatch, so this is the answer.' },
    })
    if (!matches) {
      answer = i + 1
      push({ phase: 'found', i, activeLine: 7, message: `The first mismatch is at index ${i}, so the answer is ${answer}.`,
        why: `Index ${i} holds ${nums[i]} instead of ${i + 1}, so ${i + 1} is missing and is the smallest missing positive.`,
        compare: { left: { label: 'Value', value: nums[i] }, right: { label: 'Index + 1', value: i + 1 }, op: '≠', verdict: 'Mismatch, so this is the answer.' } })
      return { input: [...values], result: answer, frames }
    }
  }

  answer = n + 1
  push({ phase: 'done', activeLine: 8, message: `Every slot 1..${n} is filled, so the answer is ${answer}.`,
    why: `Every slot 1 to ${n} holds its own value, so the smallest missing positive is ${n + 1}.` })
  return { input: [...values], result: answer, frames }
}

export const code = [
  'FUNCTION firstMissingPositive(nums)',
  '  n ← length(nums)',
  '  FOR i FROM 0 TO n − 1',
  '    WHILE 1 ≤ nums[i] ≤ n AND nums[nums[i] − 1] ≠ nums[i]',
  '      swap nums[i] with nums[nums[i] − 1]',
  '  FOR i FROM 0 TO n − 1',
  '    IF nums[i] ≠ i + 1 THEN RETURN i + 1',
  '  RETURN n + 1',
]

export const python = `def first_missing_positive(nums):
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 10 }
