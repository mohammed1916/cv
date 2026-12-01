// Dynamic programming over the array: dp[i] counts the arithmetic slices that end at index i.
export const phases = [
  { id: 'init', label: 'Start', description: 'Check the length and start every dp[i] at 0.' },
  { id: 'check', label: 'Check triple', description: 'Compare the step from nums[i-1] to nums[i] with the step from nums[i-2] to nums[i-1].' },
  { id: 'extend', label: 'Extend run', description: 'The triple is arithmetic, so each slice ending at i-1 extends to i, and the new shortest slice is added.' },
  { id: 'reset', label: 'Break run', description: 'The steps differ, so no arithmetic slice ends at i.' },
  { id: 'done', label: 'Complete', description: 'Return the total count of arithmetic slices.' },
]

// Official constraints: 1 <= nums.length <= 5000 and -1000 <= nums[i] <= 1000.
export function parseInput(text) {
  const nums = readIntegerArray(text)
  if (nums.length < 1 || nums.length > 5000) throw new Error('nums must have between 1 and 5000 values.')
  if (nums.some(value => value < -1000 || value > 1000)) throw new Error('Each value must be between -1000 and 1000.')
  return nums
}

function readIntegerArray(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('nums must be a JSON array of integers, for example [2,4,6].')
  }
  if (!Array.isArray(value) || value.some(item => !Number.isInteger(item))) {
    throw new Error('nums must be a JSON array of integers, for example [2,4,6].')
  }
  return value
}

// Unrestricted solver (used by the tests as the reference behaviour of the algorithm).
export function solve(nums) {
  if (nums.length < 3) return 0
  const dp = new Array(nums.length).fill(0)
  let total = 0
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      dp[i] = dp[i - 1] + 1
      total += dp[i]
    } else {
      dp[i] = 0
    }
  }
  return total
}

// Visual limit (not a solver limit): the trace stores a full dp copy per frame.
export const VISUAL_TRACE_LIMIT = 200

export function buildTrace(nums) {
  if (nums.length > VISUAL_TRACE_LIMIT) {
    throw new Error(`Visual trace limit: this view traces up to ${VISUAL_TRACE_LIMIT} values.`)
  }
  const frames = []
  const dp = new Array(nums.length).fill(0)
  let total = 0
  const push = fields => frames.push({ i: null, isArith: null, diffs: null, ...fields, dp: [...dp], total })

  if (nums.length < 3) {
    push({ phase: 'init', activeLine: 2, why: `Only ${nums.length} value(s) cannot form three consecutive values, so no slice exists and the count stays at zero.`, message: `Only ${nums.length} value(s), so there is no triple. Return 0.` })
    push({ phase: 'done', activeLine: 3, why: 'The loop never runs, so the function stops here and returns 0.', message: 'Done. 0 arithmetic slices.' })
    return { input: nums, result: 0, frames }
  }

  push({ phase: 'init', activeLine: 4, why: `We check each consecutive triple and repeat until the last value, adding up the slices that end at each index. A slice needs three values, so every dp entry starts at 0 and the total starts at 0.`, message: `Start with dp = 0 at all ${nums.length} indices and total = 0.` })

  for (let i = 2; i < nums.length; i++) {
    const diffs = { prev: nums[i - 1] - nums[i - 2], next: nums[i] - nums[i - 1] }
    const isArith = diffs.prev === diffs.next
    const verdict = isArith ? 'equal' : 'different'
    push({ phase: 'check', i, diffs, isArith, activeLine: 6,
      why: `Compare the step ${diffs.prev} (nums[${i - 1}] - nums[${i - 2}]) with the step ${diffs.next} (nums[${i}] - nums[${i - 1}]). Equal steps mean the three values form one arithmetic run.`,
      compare: { left: { label: 'Previous step', value: diffs.prev }, right: { label: 'Current step', value: diffs.next }, op: isArith ? '=' : '≠', verdict: isArith ? 'Equal, so the run continues.' : 'Different, so the run breaks.' },
      message: `i=${i}: steps ${diffs.prev} and ${diffs.next} are ${verdict}.` })

    if (isArith) {
      dp[i] = dp[i - 1] + 1
      push({ phase: 'extend', i, diffs, isArith, activeLine: 7,
        why: `The run continues, so every slice ending at ${i - 1} also ends at ${i}, and one new shortest slice of length 3 starts here. dp[${i}] = ${dp[i]}.`,
        message: `dp[${i}] = dp[${i - 1}] + 1 = ${dp[i]}.` })
      total += dp[i]
      push({ phase: 'extend', i, diffs, isArith, activeLine: 8,
        why: `Each slice that ends at ${i} is counted once, so the total grows by dp[${i}] = ${dp[i]}.`,
        message: `total += ${dp[i]} → ${total}.` })
    } else {
      dp[i] = 0
      push({ phase: 'reset', i, diffs, isArith, activeLine: 9,
        why: `The steps differ, so no arithmetic slice can end at ${i}. The run is broken and dp[${i}] restarts at 0.`,
        message: `dp[${i}] stays 0, so the run is broken.` })
    }
  }

  push({ phase: 'done', activeLine: 10,
    why: `The loop stops after index ${nums.length - 1} because no values remain. The total ${total} is the answer.`,
    message: `Done. ${total} arithmetic slices.` })
  return { input: nums, result: total, frames }
}

export const code = [
  'FUNCTION numberOfArithmeticSlices(nums)',
  '  IF length(nums) < 3 THEN',
  '    RETURN 0',
  '  dp ← zeros of length(nums); total ← 0',
  '  FOR i FROM 2 TO length(nums) - 1',
  '    IF nums[i] - nums[i-1] = nums[i-1] - nums[i-2] THEN',
  '      dp[i] ← dp[i-1] + 1',
  '      total ← total + dp[i]',
  '    ELSE dp[i] ← 0',
  '  RETURN total',
]

export const python = `def number_of_arithmetic_slices(nums):
    if len(nums) < 3:
        return 0
    dp = [0] * len(nums)
    total = 0
    for i in range(2, len(nums)):
        if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
            dp[i] = dp[i - 1] + 1
            total += dp[i]
        else:
            dp[i] = 0
    return total`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 12 }
