// Move Zeroes: one pass with a write pointer k. Each non-zero value is swapped forward to k,
// so non-zero values keep their relative order and zeroes collect at the tail.

export const VISUAL_LENGTH_LIMIT = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the write pointer k to 0. Positions before k hold non-zero values in order.' },
  { id: 'scan', label: 'Scan i', description: 'Look at nums[i]. A non-zero value must move to position k.' },
  { id: 'skip', label: 'Skip zero', description: 'nums[i] is zero, so leave it where it is and let the write pointer stay.' },
  { id: 'swap', label: 'Swap', description: 'Swap nums[k] and nums[i]. When k equals i the swap changes nothing.' },
  { id: 'advance', label: 'Advance k', description: 'The slot at k now holds a non-zero value, so move k forward.' },
  { id: 'done', label: 'Complete', description: 'Every non-zero value is before k and every zero is after it.' },
]

// Official constraints: 1 <= nums.length <= 10^4 and -2^31 <= nums[i] <= 2^31 - 1.
// The step view keeps at most VISUAL_LENGTH_LIMIT elements so each frame stores a full array copy.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers.')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1) throw new Error('nums must contain at least one element.')
  if (nums.length > VISUAL_LENGTH_LIMIT) throw new Error(`Step view limit: ${VISUAL_LENGTH_LIMIT} elements. The official limit is 10^4; the solver accepts it.`)
  for (const value of nums) {
    if (!Number.isInteger(value) || value < -(2 ** 31) || value > 2 ** 31 - 1) throw new Error('Every element must be a 32-bit signed integer.')
  }
  return nums
}

// Solver without the visual limit. Mutates and returns nums.
export function moveZeroesInPlace(nums) {
  let k = 0
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      ;[nums[k], nums[i]] = [nums[i], nums[k]]
      k++
    }
  }
  return nums
}

export function buildTrace(parsed) {
  const arr = [...parsed]
  const frames = []
  let k = 0
  const push = fields => frames.push({ i: -1, k, arr: [...arr], why: null, compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until i has read every position. Each non-zero value is moved forward to the write pointer k, so zeroes end up at the tail. Here k starts at 0, so the first non-zero value will land at position 0.', message: 'k = 0: the next non-zero value goes to position 0.' })
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
      push({ phase: 'skip', activeLine: 4, i, why: `i=${i} reads nums[${i}] = 0. The check "nums[i] ≠ 0" fails, so this zero stays where it is and k does not move.`,
        compare: { left: { label: `nums[${i}]`, value: arr[i] }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Equal to zero, so skip it.' }, message: `i=${i}: nums[${i}] = 0, so skip it.` })
      continue
    }
    push({ phase: 'scan', activeLine: 4, i, why: `i=${i} reads nums[${i}] = ${arr[i]}. The check "nums[i] ≠ 0" passes, so this value must move to the write slot k=${k}.`,
      compare: { left: { label: `nums[${i}]`, value: arr[i] }, right: { label: 'Zero', value: 0 }, op: '≠', verdict: 'Not zero, so it moves forward.' }, message: `i=${i}: nums[${i}] = ${arr[i]} is non-zero, so move it to k=${k}.` })
    ;[arr[k], arr[i]] = [arr[i], arr[k]]
    push({ phase: 'swap', activeLine: 5, i, why: k === i
      ? `k and i are both ${i}, so swapping nums[${k}] with itself changes nothing. The value is already in its final slot.`
      : `Swapping nums[${k}] and nums[${i}] puts the non-zero value at the write slot and moves the zero back to position ${i}.`,
      compare: { left: { label: 'k', value: k }, right: { label: 'i', value: i }, op: k === i ? '=' : '≠', verdict: k === i ? 'The same slot, so the swap is a no-op.' : 'Different slots, so the swap moves a zero back.' },
      message: k === i ? `Swap nums[${k}] with itself: no change.` : `Swap nums[${k}] and nums[${i}].` })
    k++
    push({ phase: 'advance', activeLine: 6, i, why: `The slot at k now holds a non-zero value, so the write pointer moves forward to k=${k}. The next non-zero value will go there.`, message: `k is now ${k}.` })
  }
  push({ phase: 'done', activeLine: 7, i: -1, why: `The loop stops here because i has passed every index from 0 to ${arr.length - 1}. Every non-zero value sits before k=${k}, and every zero sits after it.`,
    message: `Done: [${arr.join(', ')}].` })
  return { input: parsed, result: [...arr], frames }
}

export const code = [
  'FUNCTION moveZeroes(nums)',
  '  k ← 0',
  '  FOR i FROM 0 TO length(nums) - 1',
  '    IF nums[i] ≠ 0 THEN',
  '      SWAP nums[k] AND nums[i]',
  '      k ← k + 1',
  '  RETURN nums (zeroes now occupy the tail)',
]

export const python = `def move_zeroes(nums):
    k = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[k], nums[i] = nums[i], nums[k]
            k += 1
    return nums`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
