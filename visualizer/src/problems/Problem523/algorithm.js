// Continuous Subarray Sum: is there a contiguous subarray of length >= 2 whose sum is a multiple of k?
// Method: prefix sums modulo k. Two prefixes with the same remainder bracket a subarray whose sum is
// divisible by k. Keep only the FIRST index of each remainder so the bracketed subarray is as long as possible.
// Official constraints (verified locally): 1 <= nums.length <= 1e5, 0 <= nums[i] <= 1e9,
// 0 <= sum(nums) <= 2^31 - 1, 1 <= k <= 2^31 - 1.
// Visual limit (teaching frames only, not an official constraint): at most 30 numbers.
// k = 0 is accepted as a boundary case: a subarray sum divisible by 0 means the sum is exactly 0.

const VISUAL_LIMIT = 30

export const phases = [
  { id: 'init', label: 'Start', description: 'Seed the map with remainder 0 at index -1, the empty prefix.' },
  { id: 'scan', label: 'Add', description: 'Add the current number to the running prefix sum.' },
  { id: 'remainder', label: 'Remainder', description: 'Reduce the prefix sum modulo k (keep the raw sum when k = 0).' },
  { id: 'check', label: 'Check', description: 'This remainder was seen before. Test whether the subarray between them has length at least 2.' },
  { id: 'short', label: 'Too short', description: 'The earlier index is only one step back, so this subarray has length 1. Keep the earlier index.' },
  { id: 'record', label: 'Record', description: 'First time this remainder appears: remember its index.' },
  { id: 'found', label: 'Found', description: 'A remainder repeats with a gap of at least 2, so a valid subarray exists.' },
  { id: 'none', label: 'None', description: 'No remainder repeats with a long enough gap, so no valid subarray exists.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an object such as {"nums":[4,8,3],"k":9}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.nums)) throw new Error('Provide a nums array and a k value.')
  const { nums } = parsed
  if (nums.length < 1 || nums.length > 100000) throw new Error('nums must have between 1 and 100000 entries.')
  if (!nums.every(value => Number.isInteger(value) && value >= 0 && value <= 1e9)) {
    throw new Error('Each nums entry must be an integer from 0 to 1000000000.')
  }
  if (nums.reduce((sum, value) => sum + value, 0) > 2 ** 31 - 1) throw new Error('The sum of nums must be at most 2^31 - 1.')
  if (!Number.isInteger(parsed.k) || parsed.k < 0 || parsed.k > 2 ** 31 - 1) throw new Error('k must be an integer from 1 to 2147483647 (0 is accepted as a boundary case).')
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} numbers so the frames stay readable. The solver itself has no such limit.`)
  return { nums, k: parsed.k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const seen = new Map([[0, -1]])
  const snapshot = () => [...seen.entries()]
  let total = 0
  frames.push({ phase: 'init', activeLine: 2, i: -1, total: 0, key: null, first: null, length: null, seen: snapshot(),
    result: null, message: `Start with remainder 0 at index -1 (k = ${k}).`,
    why: 'We do this step and repeat it for each number until a remainder repeats with a gap of at least 2 or the numbers run out. The empty prefix, sum 0 at index -1, is recorded first so a subarray starting at index 0 can also be found.' })
  frames.push({ phase: 'init', activeLine: 3, i: -1, total: 0, key: null, first: null, length: null, seen: snapshot(),
    result: null, message: 'Running total starts at 0.',
    why: 'The running total is the sum of every number read so far. Nothing has been read yet, so it starts at 0.' })

  for (let i = 0; i < nums.length; i++) {
    total += nums[i]
    frames.push({ phase: 'scan', activeLine: 5, i, total, key: null, first: null, length: null, seen: snapshot(),
      result: null, message: `Index ${i}: add ${nums[i]}, running total ${total}.`,
      why: `Index ${i} adds ${nums[i]} to the running total, giving ${total}. This total is the prefix sum for everything up to index ${i}.` })
    const key = k === 0 ? total : total % k
    frames.push({ phase: 'remainder', activeLine: 6, i, total, key, first: null, length: null, seen: snapshot(),
      result: null, message: `Key ${key}${k === 0 ? ' (k = 0, so the raw total)' : ` = ${total} mod ${k}`}.`,
      why: k === 0
        ? `k is 0, so the raw total ${total} is the key. A repeated total means the numbers between the two positions add up to 0.`
        : `The key is ${total} mod ${k} = ${key}. Two prefix sums with the same key differ by a multiple of ${k}.` })
    if (seen.has(key)) {
      const first = seen.get(key)
      const length = i - first
      if (length >= 2) {
        frames.push({ phase: 'found', activeLine: 8, i, total, key, first, length, seen: snapshot(),
          result: true, message: `Found: key ${key} was seen at index ${first}, so indices ${first + 1} to ${i} form a subarray of length ${length}.`,
          why: `The loop stops here because key ${key} was seen at index ${first} and the subarray from index ${first + 1} to ${i} has length ${length}, which is at least 2. Its sum is a multiple of ${k === 0 ? 'zero, so it is 0' : k}.`,
          compare: { left: { label: 'Subarray length', value: length }, right: { label: 'Minimum length', value: 2 }, op: '>=', verdict: 'Long enough, so the answer is true.' } })
        return { input: { nums, k }, result: true, frames }
      }
      frames.push({ phase: 'short', activeLine: 8, i, total, key, first, length, seen: snapshot(),
        result: null, message: `Key ${key} was seen at index ${first}, but the gap is only ${length}. Keep the earlier index.`,
        why: `Key ${key} repeats, but the subarray from index ${first + 1} to ${i} has length ${length}. A single number does not count, so the earlier index ${first} stays.`,
        compare: { left: { label: 'Subarray length', value: length }, right: { label: 'Minimum length', value: 2 }, op: '<', verdict: 'Too short, so keep the earlier index.' } })
    } else {
      seen.set(key, i)
      frames.push({ phase: 'record', activeLine: 9, i, total, key, first: null, length: null, seen: snapshot(),
        result: null, message: `First time key ${key} appears: record index ${i}.`,
        why: `Key ${key} is new, so index ${i} is stored as its first index. Keeping the first index gives the longest possible subarray for later matches.` })
    }
  }

  frames.push({ phase: 'none', activeLine: 10, i: nums.length, total, key: null, first: null, length: null, seen: snapshot(),
    result: false, message: 'No remainder repeats with a gap of at least 2: no valid subarray.',
    why: 'The loop stops here because every number has been read and no remainder repeated with a gap of at least 2, so no valid subarray exists.' })
  return { input: { nums, k }, result: false, frames }
}

export const code = [
  'FUNCTION checkSubarraySum(nums, k)',
  '  firstSeen ← {0: -1}',
  '  total ← 0',
  '  FOR i ← 0 TO length(nums) − 1',
  '    total ← total + nums[i]',
  '    key ← total mod k, or total itself when k = 0',
  '    IF key IS IN firstSeen THEN',
  '      IF i − firstSeen[key] ≥ 2 THEN RETURN true',
  '    ELSE firstSeen[key] ← i',
  '  RETURN false',
]

export const python = `def check_subarray_sum(nums, k):
    first_seen = {0: -1}
    total = 0
    for i, value in enumerate(nums):
        total += value
        key = total % k if k else total
        if key in first_seen:
            if i - first_seen[key] >= 2:
                return True
        else:
            first_seen[key] = i
    return False`

// Pseudocode line -> Python line. Line 8 covers the length test; line 9 (store) maps to the else branch body.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 11, 10: 12 }
