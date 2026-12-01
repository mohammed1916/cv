// Bottom-up DP: dp[i] is the least total cost to reach the top step i.
export const phases = [
  { id: 'init', label: 'Start', description: 'Starting on step 0 or step 1 is free, so dp[0] and dp[1] are 0.' },
  { id: 'loop', label: 'Next step', description: 'Consider step i. The climber reaches it from step i-1 or step i-2.' },
  { id: 'compute-one', label: 'One step', description: 'Candidate: pay cost[i-1] and climb one step from i-1.' },
  { id: 'compute-two', label: 'Two steps', description: 'Candidate: pay cost[i-2] and climb two steps from i-2.' },
  { id: 'assign', label: 'Store minimum', description: 'Keep the smaller candidate as dp[i].' },
  { id: 'done', label: 'Complete', description: 'The top is one past the last step, so the answer is dp[n].' },
]

// Official constraints (checked against the local statement record): 2 <= cost.length <= 1000, 0 <= cost[i] <= 999.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of at least two costs.')
  }
  if (!Array.isArray(value) || value.length < 2 || value.length > 1000) {
    throw new Error('Enter a JSON array with 2 to 1000 costs.')
  }
  if (!value.every(item => Number.isInteger(item) && item >= 0 && item <= 999)) {
    throw new Error('Each cost must be an integer from 0 to 999.')
  }
  return value.slice()
}

export function buildTrace(cost) {
  const n = cost.length
  const dp = Array(n + 1).fill(null)
  const frames = []
  const snap = fields => frames.push({ ...fields, dp: dp.slice(), cost: cost.slice() })

  dp[0] = 0
  dp[1] = 0
  snap({ phase: 'init', activeLine: 3, i: null, one: null, two: null,
    why: `We do this step and repeat it for each step until the top: the cheapest way to stand on step i is its cost plus the cheaper of the two steps below it. The climber may start on step 0 or step 1 for free, so dp[0] = 0 and dp[1] = 0. There are ${n} steps in cost.`,
    message: `cost has ${n} steps. dp[0] = 0 and dp[1] = 0.` })

  for (let i = 2; i <= n; i++) {
    snap({ phase: 'loop', activeLine: 4, i, one: null, two: null,
      why: `Step ${i} is next. The climber can arrive from step ${i - 1} or from step ${i - 2}, so both candidates are computed and the cheaper one is kept.`,
      message: `Step i = ${i}: choose the cheaper way to arrive.` })
    const one = dp[i - 1] + cost[i - 1]
    snap({ phase: 'compute-one', activeLine: 5, i, one, two: null,
      why: `Arriving by one step from ${i - 1} means paying the cost of step ${i - 1} (${cost[i - 1]}) on top of dp[${i - 1}] = ${dp[i - 1]}, giving ${one}.`,
      message: `One step from ${i - 1}: dp[${i - 1}] + cost[${i - 1}] = ${dp[i - 1]} + ${cost[i - 1]} = ${one}.` })
    const two = dp[i - 2] + cost[i - 2]
    snap({ phase: 'compute-two', activeLine: 5, i, one, two,
      why: `Arriving by two steps from ${i - 2} means paying the cost of step ${i - 2} (${cost[i - 2]}) on top of dp[${i - 2}] = ${dp[i - 2]}, giving ${two}. Both candidates are now known.`,
      message: `Two steps from ${i - 2}: dp[${i - 2}] + cost[${i - 2}] = ${dp[i - 2]} + ${cost[i - 2]} = ${two}.` })
    dp[i] = Math.min(one, two)
    snap({ phase: 'assign', activeLine: 5, i, one, two,
      compare: { left: { label: 'One step', value: one }, right: { label: 'Two steps', value: two }, op: one <= two ? '<=' : '>', verdict: one <= two ? 'The one-step candidate is cheaper or equal, so it is kept.' : 'The two-step candidate is cheaper, so it is kept.' },
      why: `The two candidates are ${one} and ${two}. The smaller one, ${dp[i]}, is the cheapest way to reach step ${i}, so it is stored as dp[${i}].`,
      message: `dp[${i}] = min(${one}, ${two}) = ${dp[i]}.` })
  }

  const result = dp[n]
  snap({ phase: 'done', activeLine: 6, i: null, one: null, two: null,
    why: `The loop stops here because every step up to ${n} has been computed. The top is one past the last step, so the answer is dp[${n}] = ${result}, and the climber backtracks no further.`,
    message: `Return dp[${n}] = ${result}.` })
  return { input: cost, result, frames }
}

export const code = [
  'FUNCTION minCostClimbingStairs(cost)',
  '  n ← length(cost)',
  '  dp[0] ← 0; dp[1] ← 0',
  '  FOR i FROM 2 TO n',
  '    dp[i] ← min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])',
  '  RETURN dp[n]',
]

export const python = `def min_cost_climbing_stairs(cost):
    n = len(cost)
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
    return dp[n]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
