// Interval DP over the padded array. dp[l][r] is the best total for the balloons strictly between l and r,
// when k is the last balloon burst inside that interval. Its neighbours l and r then survive to the end.

export const phases = [
  { id: 'init', label: 'Pad and allocate', description: 'Add a 1 at each end and create the dp table; dp[l][r] covers the open interval between l and r.' },
  { id: 'choose', label: 'Choose last balloon', description: 'Pick k as the last balloon burst inside (l, r). Its coins are the product of its two outside neighbours and itself.' },
  { id: 'update', label: 'Keep best', description: 'Compare the total for this k with the best found so far for (l, r) and keep the larger.' },
  { id: 'done', label: 'Answer', description: 'dp[0][last] covers the whole padded array, so it is the maximum coins.' },
]

// Official constraints (verified against local-reference/leetcode/raw): 1 <= n <= 300 and 0 <= nums[i] <= 100.
// Visual limit (labelled): the table view shows up to 12 balloons, because frames copy the whole table.
export function parseInput(text) {
  let nums = text
  if (typeof text === 'string') {
    try {
      nums = JSON.parse(text)
    } catch {
      throw new Error('Input must be a JSON array such as [3, 1, 5, 8].')
    }
  }
  if (nums && !Array.isArray(nums) && Array.isArray(nums.nums)) nums = nums.nums
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1 || nums.length > 300) throw new Error('nums must hold between 1 and 300 balloons.')
  if (!nums.every(v => Number.isInteger(v) && v >= 0 && v <= 100)) throw new Error('Each balloon value must be an integer from 0 to 100.')
  if (nums.length > 12) throw new Error('Visual limit: this table view shows up to 12 balloons.')
  return [...nums]
}

export function buildTrace(nums) {
  const balloons = [1, ...nums, 1]
  const n = balloons.length
  const dp = Array.from({ length: n }, () => Array(n).fill(0))
  const frames = []
  const snap = fields => frames.push({
    dp: dp.map(row => [...row]), balloons: [...balloons], left: null, right: null, k: null, coins: null, total: null, why: null, compare: null, ...fields,
  })

  snap({ phase: 'init', activeLine: 4, why: 'We pick a last balloon for each interval and repeat until every interval of the padded row is scored. We start with the empty table, because the shortest intervals have nothing inside them yet.', message: `Padded to [${balloons.join(', ')}]. dp[l][r] is the best total strictly between l and r.` })
  for (let length = 2; length < n; length++) {
    for (let left = 0; left < n - length; left++) {
      const right = left + length
      for (let k = left + 1; k < right; k++) {
        const coins = balloons[left] * balloons[k] * balloons[right]
        const total = dp[left][k] + coins + dp[k][right]
        snap({ phase: 'choose', activeLine: 9, left, right, k, coins,
          why: `Assume balloon ${k} is the last one burst between ${left} and ${right}. Then its neighbours are ${balloons[left]} and ${balloons[right]}, so it earns ${balloons[left]}×${balloons[k]}×${balloons[right]} = ${coins}. The two sides are already in the table: dp[${left}][${k}] = ${dp[left][k]} and dp[${k}][${right}] = ${dp[k][right]}.`,
          message: `(${left}, ${right}): if balloon ${k} is last, it earns ${balloons[left]}×${balloons[k]}×${balloons[right]} = ${coins}.` })
        const previous = dp[left][right]
        const improved = total > previous
        if (improved) dp[left][right] = total
        snap({ phase: 'update', activeLine: 11, left, right, k, coins, total,
          why: `Total for k = ${k} is ${dp[left][k]} + ${coins} + ${dp[k][right]} = ${total}. We compare it with the best so far for (${left}, ${right}).`,
          compare: { left: { label: 'Total with k', value: total }, right: { label: 'Best before', value: previous }, op: improved ? '>' : '<=', verdict: improved ? 'It is larger, so it becomes the new best.' : 'It is not larger, so the best stays.' },
          message: improved
            ? `Total ${total} beats the previous best, so dp[${left}][${right}] = ${total}.`
            : `Total ${total} does not beat dp[${left}][${right}] = ${dp[left][right]}.` })
      }
    }
  }
  snap({ phase: 'done', activeLine: 12, left: 0, right: n - 1,
    why: `The loop stops here because every interval from length 2 up to the full row has been scored. The whole row is the last interval, so its best total is the answer: ${dp[0][n - 1]}.`,
    message: `Maximum coins = dp[0][${n - 1}] = ${dp[0][n - 1]}.` })
  return { input: [...nums], result: dp[0][n - 1], frames }
}

export const code = [
  'FUNCTION maxCoins(nums)',
  '  balloons ← [1] + nums + [1]',
  '  n ← length of balloons',
  '  dp ← n × n table of zeros',
  '  FOR length ← 2 TO n − 1',
  '    FOR left ← 0 TO n − length − 1',
  '      right ← left + length',
  '      FOR k ← left + 1 TO right − 1',
  '        coins ← balloons[left] × balloons[k] × balloons[right]',
  '        total ← dp[left][k] + coins + dp[k][right]',
  '        dp[left][right] ← MAX(dp[left][right], total)',
  '  RETURN dp[0][n − 1]',
]

export const python = `def max_coins(nums):
    balloons = [1] + nums + [1]
    n = len(balloons)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for left in range(n - length):
            right = left + length
            for k in range(left + 1, right):
                coins = balloons[left] * balloons[k] * balloons[right]
                total = dp[left][k] + coins + dp[k][right]
                dp[left][right] = max(dp[left][right], total)
    return dp[0][n - 1]`

// The Python lines are numbered like the pseudocode, so the map is the identity.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12 }
