// Combination Sum IV: count ordered sequences of positive numbers that sum to target.
// dp[t] = number of ordered sequences with sum t; dp[0] = 1 (the empty sequence).

export const phases = [
  { id: 'init', label: 'Start', description: 'Create dp[0..target] and set dp[0] = 1 for the empty sequence.' },
  { id: 'sum', label: 'Target sum', description: 'Pick the next total i that needs a count.' },
  { id: 'skip', label: 'Too large', description: 'This number is larger than i, so it cannot be the last number of a sequence ending at i.' },
  { id: 'add', label: 'Add ways', description: 'Sequences that end with num and sum to i - num are all valid ways to reach i.' },
  { id: 'done', label: 'Answer', description: 'dp[target] counts every ordered sequence that sums to target.' },
]

// Official constraints: nums has unique positive values, 1 <= nums.length <= 200,
// 1 <= nums[i] <= 1000, 1 <= target <= 1000.
// Visual limit (not an official rule): the trace is capped at 8 numbers and target 40 so every frame can show the full table.
const VISUAL_MAX_NUMS = 8
const VISUAL_MAX_TARGET = 40

export function parseInput(text) {
  let parsed
  try { parsed = JSON.parse(String(text ?? '')) } catch { throw new Error('Input must be JSON like {"nums":[1,2],"target":3}.') }
  const { nums, target } = parsed ?? {}
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 200) throw new Error('nums must be an array of 1 to 200 numbers.')
  if (!nums.every(num => Number.isInteger(num) && num >= 1 && num <= 1000)) throw new Error('Each num must be an integer from 1 to 1000.')
  if (new Set(nums).size !== nums.length) throw new Error('nums must contain unique values.')
  if (!Number.isInteger(target) || target < 1 || target > 1000) throw new Error('target must be an integer from 1 to 1000.')
  if (nums.length > VISUAL_MAX_NUMS || target > VISUAL_MAX_TARGET) {
    throw new Error(`Visual limit: this visualizer traces up to ${VISUAL_MAX_NUMS} numbers and target ${VISUAL_MAX_TARGET}. The solver itself accepts the full range.`)
  }
  return { nums: [...nums], target }
}

export function buildTrace({ nums, target }) {
  const frames = []
  const dp = Array(target + 1).fill(0)
  const push = fields => frames.push({ ...fields, dp: [...dp], nums: [...nums], target })

  dp[0] = 1
  push({ phase: 'init', i: 0, num: null, prev: null, activeLine: 2, message: `Create dp[0..${target}] and set dp[0] = 1.`,
    why: `dp[0] counts the empty sequence, which is the one way to reach sum 0. Every other entry starts at 0 and is filled in as the sums grow.` })

  for (let i = 1; i <= target; i++) {
    push({ phase: 'sum', i, num: null, prev: null, activeLine: 4, message: `Count ordered ways to reach sum ${i}.`,
      why: `We do this step and repeat it until the target: for sum ${i}, try every number as the last number of a sequence that reaches ${i}.` })
    for (const num of nums) {
      if (num > i) {
        push({ phase: 'skip', i, num, prev: null, activeLine: 6, message: `num=${num} is larger than ${i}: no sequence ends with it here.`,
          compare: { left: { label: 'num', value: num }, right: { label: 'i', value: i }, op: '>', verdict: 'Too large to be the last number, so skip it.' },
          why: `${num} is bigger than the sum ${i}, so a sequence that ends with ${num} would overshoot ${i}. Nothing is added for this number.` })
        continue
      }
      const prev = i - num
      dp[i] += dp[prev]
      push({ phase: 'add', i, num, prev, activeLine: 7,
        message: `num=${num}: dp[${i}] += dp[${prev}] (${dp[prev]}), so dp[${i}] = ${dp[i]}.`,
        compare: { left: { label: 'num', value: num }, right: { label: 'i', value: i }, op: '<=', verdict: 'It fits, so the ways to reach i - num extend to i.' },
        why: `${num} fits inside ${i}. Each of the ${dp[prev]} ways to reach ${prev} can be extended by ${num}, so dp[${i}] grows by dp[${prev}].` })
    }
  }

  // The outer loop has passed the target, so it stops and the table holds every answer.
  push({ phase: 'done', i: target, num: null, prev: null, activeLine: 8, message: `Answer: dp[${target}] = ${dp[target]} ordered sequences.`,
    why: `The loop stops because the sum has reached the target ${target}. dp[${target}] now counts every ordered sequence that adds to ${target}.` })
  return { input: { nums, target }, result: dp[target], frames }
}

export const code = [
  'FUNCTION combinationSum4(nums, target)',
  '  dp ← array of target + 1 zeros',
  '  dp[0] ← 1',
  '  FOR i FROM 1 TO target',
  '    FOR EACH num IN nums',
  '      IF num ≤ i THEN',
  '        dp[i] ← dp[i] + dp[i − num]',
  '  RETURN dp[target]',
]

export const python = `def combinationSum4(nums, target):
    dp = [0] * (target + 1)
    dp[0] = 1
    for i in range(1, target + 1):
        for num in nums:
            if num <= i:
                dp[i] += dp[i - num]
    return dp[target]`

// Pseudocode line -> Python line (the Python listing has no header lines).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
