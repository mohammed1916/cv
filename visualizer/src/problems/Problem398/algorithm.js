// Reservoir-style selection: scan once; the k-th matching index replaces the kept answer
// with probability 1/k, so each matching index ends up with equal probability.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the match count to 0 and the answer to none.' },
  { id: 'scan', label: 'Scan', description: 'Skip indices whose value is not the target.' },
  { id: 'found', label: 'Count match', description: 'A matching index is the k-th candidate, so k increases by one.' },
  { id: 'pick', label: 'Replace answer', description: 'The random integer in 1..k is 1 (probability 1/k), so this index becomes the answer.' },
  { id: 'skip', label: 'Keep answer', description: 'The random check failed, so the previous answer stays.' },
  { id: 'done', label: 'Return', description: 'Return the kept index.' },
]

// Official constraints: 1 <= nums.length <= 2 * 10^4, 32-bit integers, target appears in nums.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON such as {"nums": [1, 2, 3], "target": 2}.')
  }
  if (!parsed || !Array.isArray(parsed.nums)) throw new Error('Provide "nums" as an array of integers.')
  const { nums, target } = parsed
  if (nums.length < 1 || nums.length > 20000) throw new Error('nums must have between 1 and 20000 elements.')
  if (!nums.every(n => Number.isInteger(n) && n >= -(2 ** 31) && n <= 2 ** 31 - 1)) {
    throw new Error('Every nums value must be a 32-bit integer.')
  }
  if (!Number.isInteger(target) || !nums.includes(target)) throw new Error('target must be an integer that appears in nums.')
  return { nums: [...nums], target }
}

// Fixed-seed generator: playback is reproducible. Any randomInt(low, high) policy may be passed instead.
export function seededRandomInt(seed) {
  let state = seed >>> 0
  return (low, high) => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    const unit = ((t ^ (t >>> 14)) >>> 0) / 4294967296
    return low + Math.floor(unit * (high - low + 1))
  }
}

export function buildTrace(parsed, randomInt = seededRandomInt(398)) {
  const { nums, target } = parsed
  const frames = []
  let count = 0
  let result = -1
  const matches = []
  const push = fields => frames.push({ ...fields, count, result, matches: [...matches] })

  push({ phase: 'init', i: -1, activeLine: 2, roll: null, why: `We do this step and repeat it until every index of nums has been scanned. Here we start pick(${target}) with count 0 and no answer yet.`, compare: null, message: `Start pick(${target}) with count 0 and no answer.` })
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== target) {
      push({ phase: 'scan', i, activeLine: 5, roll: null,
        why: `nums[${i}] = ${nums[i]} is compared with the target ${target}. They differ, so this index cannot be the answer and the loop moves on.`,
        compare: { left: { label: `nums[${i}]`, value: nums[i] }, right: { label: 'Target', value: target }, op: '≠', verdict: 'Different, so skip it.' },
        message: `nums[${i}] = ${nums[i]} is not the target, so continue.` })
      continue
    }
    count += 1
    matches.push(i)
    push({ phase: 'found', i, activeLine: 6, roll: null,
      why: `nums[${i}] = ${target} equals the target, so it is the ${count}-th match. Only the count changes here; the answer is decided by the random draw next.`,
      compare: { left: { label: `nums[${i}]`, value: nums[i] }, right: { label: 'Target', value: target }, op: '=', verdict: `A match, so it is candidate number ${count}.` },
      message: `Match at index ${i}: count becomes ${count}.` })
    const value = randomInt(1, count)
    if (!Number.isInteger(value) || value < 1 || value > count) throw new Error(`randomInt(1, ${count}) returned ${value}.`)
    const roll = { low: 1, high: count, value }
    if (value === 1) {
      result = i
      push({ phase: 'pick', i, activeLine: 8, roll,
        why: `The draw randomInt(1, ${count}) picks a number from 1 to ${count}. It returned 1, so index ${i} takes over the answer. Each of the ${count} matches has the same 1/${count} chance.`,
        compare: { left: { label: 'Draw', value }, right: { label: 'Replace when', value: 1 }, op: '=', verdict: 'Equal to 1, so this index replaces the answer.' },
        message: `randomInt(1, ${count}) = 1, so index ${i} replaces the answer (chance 1/${count}).` })
    } else {
      push({ phase: 'skip', i, activeLine: 9, roll,
        why: `The draw randomInt(1, ${count}) returned ${value}, not 1. The previous answer ${result} is kept, so this match is not chosen.`,
        compare: { left: { label: 'Draw', value }, right: { label: 'Replace when', value: 1 }, op: '≠', verdict: 'Not 1, so the answer stays.' },
        message: `randomInt(1, ${count}) = ${value}, so the answer stays ${result}.` })
    }
  }
  push({ phase: 'done', i: nums.length, activeLine: 10, roll: null,
    why: `The loop stops here because every index from 0 to ${nums.length - 1} has been scanned. The kept index is ${result}.`,
    compare: null, message: `Return ${result}.` })
  return { input: parsed, result, frames }
}

export const code = [
  'FUNCTION pick(target)',
  '  count ← 0',
  '  answer ← none',
  '  FOR i ← 0 TO length(nums) − 1',
  '    IF nums[i] ≠ target THEN continue',
  '    count ← count + 1',
  '    IF randomInt(1, count) = 1 THEN',
  '      answer ← i',
  '    ELSE keep answer',
  '  RETURN answer',
]

export const python = `import random


class Solution:
    def __init__(self, nums):
        self.nums = nums

    def pick(self, target):
        count = 0
        answer = -1
        for i, num in enumerate(self.nums):
            if num != target:
                continue
            count += 1
            if random.randint(1, count) == 1:
                answer = i
        return answer`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 11, 6: 13, 7: 14, 8: 15, 9: 14, 10: 16 }
