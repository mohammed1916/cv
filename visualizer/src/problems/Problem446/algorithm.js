// Count arithmetic subsequences (length >= 3, indices strictly increasing, equal consecutive gaps).
// dp[i] maps a common difference d to how many arithmetic subsequences of length >= 2 end at index i
// with difference d. Every pair (j, i) starts one, and each subsequence ending at j with the same d
// extends to a new one ending at i, which is counted in the answer.

// Official constraints (checked against the local statement copy): 1 <= length <= 1000, values fit in 32-bit signed integers.
const MAX_LENGTH = 1000
const MIN_VALUE = -(2 ** 31)
const MAX_VALUE = 2 ** 31 - 1

export const phases = [
  { id: 'start', label: 'Start', description: 'Create one empty difference map for every endpoint index.' },
  { id: 'endpoint', label: 'Choose endpoint', description: 'Fix index i as the last element of the subsequences being built.' },
  { id: 'pair', label: 'Earlier index j', description: 'Compute the difference d = nums[i] - nums[j] and look up how many subsequences ending at j already use d.' },
  { id: 'extend', label: 'Extend', description: 'Each of those subsequences extends to i, and each extension has length >= 3, so it is counted.' },
  { id: 'seed', label: 'Record at i', description: 'Store the pair (j, i) plus the extensions as subsequences ending at i with difference d.' },
  { id: 'done', label: 'Complete', description: 'Return the total number of arithmetic subsequences.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON, for example [2,5,8,11].')
  }
  if (!Array.isArray(nums)) throw new Error('The input must be a JSON array of integers.')
  if (nums.length < 1 || nums.length > MAX_LENGTH) throw new Error(`The array needs 1 to ${MAX_LENGTH} entries.`)
  nums.forEach((value, index) => {
    if (!Number.isInteger(value) || value < MIN_VALUE || value > MAX_VALUE) {
      throw new Error(`Entry ${index} must be a 32-bit signed integer.`)
    }
  })
  return nums
}

// Counts are BigInt inside the solver because the answer can exceed 2^53 for long inputs.
// Frames and the result store decimal strings so every snapshot is plain data.
export function buildTrace(nums) {
  const n = nums.length
  const frames = []
  const dp = Array.from({ length: n }, () => new Map())
  let ans = 0n

  const snap = fields => frames.push({
    i: null, j: null, d: null, cnt: null,
    ...fields,
    ans: ans.toString(),
    dp: dp.map(map => [...map].map(([diff, count]) => [String(diff), count.toString()])),
  })

  snap({ phase: 'start', activeLine: 4, message: `n = ${n}. Every endpoint starts with an empty difference map.` })
  for (let i = 0; i < n; i++) {
    snap({ phase: 'endpoint', i, activeLine: 5, message: `Endpoint i=${i} (value ${nums[i]}).` })
    for (let j = 0; j < i; j++) {
      const d = nums[i] - nums[j]
      const cnt = dp[j].get(d) ?? 0n
      snap({
        phase: 'pair', i, j, d, cnt: cnt.toString(), activeLine: 8,
        message: `Pair (${j}, ${i}): difference ${d}. ${cnt} subsequence(s) ending at j can extend.`,
      })
      ans += cnt
      snap({
        phase: 'extend', i, j, d, cnt: cnt.toString(), activeLine: 9,
        message: cnt === 0n ? 'Nothing to extend, so the answer is unchanged.' : `Add ${cnt} new subsequence(s) of length >= 3. Total ${ans}.`,
      })
      dp[i].set(d, (dp[i].get(d) ?? 0n) + cnt + 1n)
      snap({
        phase: 'seed', i, j, d, cnt: cnt.toString(), activeLine: 10,
        message: `dp[${i}][${d}] = ${dp[i].get(d)} (the pair plus its extensions).`,
      })
    }
  }
  snap({ phase: 'done', activeLine: 11, message: `Done. ${ans} arithmetic subsequences.` })
  return { input: nums, result: ans.toString(), frames }
}

export const code = [
  'FUNCTION numberOfArithmeticSlices(nums)',
  '  n ← length(nums)',
  '  ans ← 0',
  '  dp ← n empty maps (difference → count)',
  '  FOR i FROM 0 TO n - 1',
  '    FOR j FROM 0 TO i - 1',
  '      d ← nums[i] - nums[j]',
  '      cnt ← dp[j][d], or 0 if absent',
  '      ans ← ans + cnt',
  '      dp[i][d] ← dp[i][d] + cnt + 1',
  '  RETURN ans',
]

export const python = `def number_of_arithmetic_slices(nums):
    n = len(nums)
    ans = 0
    dp = [dict() for _ in range(n)]
    for i in range(n):
        for j in range(i):
            d = nums[i] - nums[j]
            cnt = dp[j].get(d, 0)
            ans += cnt
            dp[i][d] = dp[i].get(d, 0) + cnt + 1
    return ans`

// Pseudocode line -> Python line. The two listings have the same shape, so the mapping is one-to-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
