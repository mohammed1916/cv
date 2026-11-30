// Longest strictly increasing subsequence by quadratic dynamic programming.
// dp[i] is the length of the longest increasing subsequence that ends at nums[i].
// This is the routed visual's method; the storyGuide mentions patience sorting, which is not shown here.

export const MAX_VISUAL_LENGTH = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Every element alone is a subsequence of length 1, so dp starts as all ones.' },
  { id: 'outer', label: 'Choose end', description: 'Treat nums[i] as the element that ends the subsequence.' },
  { id: 'check', label: 'Compare', description: 'Ask whether nums[j] < nums[i], so nums[i] can extend a subsequence ending at nums[j].' },
  { id: 'update', label: 'Extend', description: 'Extending the best subsequence that ends at j gives a longer one that ends at i.' },
  { id: 'no_update', label: 'Keep', description: 'The extension does not beat the current dp[i].' },
  { id: 'done', label: 'Complete', description: 'The answer is the largest dp value.' },
]

// Official constraints: 1 <= nums.length <= 2500 and -10^4 <= nums[i] <= 10^4.
// The 12-value cap is a visual limit for this view only; the solver itself is not limited.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers.')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1 || nums.length > 2500) throw new Error('Official constraint: 1 <= nums.length <= 2500.')
  if (!nums.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000)) {
    throw new Error('Official constraint: every value is an integer from -10^4 to 10^4.')
  }
  if (nums.length > MAX_VISUAL_LENGTH) throw new Error(`Visual limit: this view shows at most ${MAX_VISUAL_LENGTH} values.`)
  return nums
}

export function buildTrace(nums) {
  const n = nums.length
  const frames = []
  const dp = Array(n).fill(1)
  const snap = fields => frames.push({ nums: [...nums], dp: [...dp], i: -1, j: -1, candidate: null, result: null, ...fields })

  if (n === 0) {
    snap({ phase: 'init', activeLine: 2, why: 'There is nothing to scan, so the answer is the empty length.', compare: null, message: 'Empty array: there is no subsequence, so return 0.' })
    snap({ phase: 'done', activeLine: 8, result: 0, why: 'The loop stops here because there are no elements to scan. The answer is 0.', compare: null, message: 'Done. Longest increasing subsequence length = 0.' })
    return { input: nums, result: 0, frames }
  }

  snap({ phase: 'init', activeLine: 3, why: `We do this step and repeat it until every one of the ${n} elements has been treated as an ending element. First, each element alone is a subsequence of length 1, so dp is ${JSON.stringify(dp)}.`, compare: null, message: 'Initialize dp[i] = 1 for all i. Every element is a subsequence of length 1.' })

  for (let i = 0; i < n; i += 1) {
    snap({ phase: 'outer', i, activeLine: 4, why: `Pick nums[${i}]=${nums[i]} as the element that ends the subsequence. Earlier elements j < ${i} are checked against it.`, compare: null, message: `Outer loop i=${i}: consider nums[${i}]=${nums[i]} as the ending element.` })
    for (let j = 0; j < i; j += 1) {
      const extends_ = nums[j] < nums[i]
      snap({
        phase: 'check', i, j, activeLine: 6,
        why: `Can nums[${i}] continue the subsequence that ends at nums[${j}]? That needs nums[${j}] to be strictly smaller, so the values must rise.`,
        compare: { left: { label: `nums[${j}]`, value: nums[j] }, right: { label: `nums[${i}]`, value: nums[i] }, op: extends_ ? '<' : '>=', verdict: extends_ ? 'Smaller, so nums[i] can extend it.' : 'Not smaller, so skip this j.' },
        message: `Compare nums[${j}]=${nums[j]} < nums[${i}]=${nums[i]}? ${extends_ ? 'Yes, it can extend.' : 'No, skip.'}`,
      })
      if (extends_) {
        const candidate = dp[j] + 1
        const before = dp[i]
        const improved = candidate > dp[i]
        if (improved) dp[i] = candidate
        snap({
          phase: improved ? 'update' : 'no_update', i, j, candidate, activeLine: 7,
          why: improved
            ? `Extending the best subsequence ending at nums[${j}] gives length dp[${j}]+1 = ${candidate}, which is longer than the ${before} we had for nums[${i}].`
            : `Extending nums[${j}] gives only length ${candidate}, which is not longer than the ${before} already known for nums[${i}].`,
          compare: { left: { label: `dp[${j}]+1`, value: candidate }, right: { label: `dp[${i}] before`, value: before }, op: improved ? '>' : '<=', verdict: improved ? 'Longer, so dp[i] takes this value.' : 'Not longer, so dp[i] keeps its value.' },
          message: improved
            ? `dp[${i}] = max(dp[${i}], dp[${j}]+1) → dp[${i}] = ${dp[i]}.`
            : `dp[${j}]+1 = ${candidate} does not beat dp[${i}] = ${dp[i]}. No update.`,
        })
      }
    }
  }

  const result = Math.max(...dp)
  snap({ phase: 'done', result, activeLine: 8, why: `The loop stops here because every index from 0 to ${n - 1} has been treated as an ending element. The longest subsequence is the largest dp value, ${result}.`, compare: null, message: `Done. max(dp) = ${result}, the longest increasing subsequence length.` })
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION lengthOfLIS(nums)',
  '  IF nums is empty THEN RETURN 0',
  '  dp ← array of length(nums), every entry 1',
  '  FOR i FROM 0 TO length(nums) - 1',
  '    FOR j FROM 0 TO i - 1',
  '      IF nums[j] < nums[i] THEN',
  '        dp[i] ← max(dp[i], dp[j] + 1)',
  '  RETURN max(dp)',
]

export const python = `def length_of_lis(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9 }
