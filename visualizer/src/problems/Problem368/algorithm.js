// Largest divisible subset: sort, then a longest-chain DP where each number extends the best chain
// of an earlier number that divides it. Official constraints (verified against the cached statement):
// 1 <= nums.length <= 1000, 1 <= nums[i] <= 2 × 10^9, all values distinct.

// Visual limit (labelled): the step-by-step trace records every pair, so it is limited to this many numbers.
// The solver below has no such limit.
export const VISUAL_LIMIT = 24

export const phases = [
  { id: 'empty', label: 'Empty', description: 'No numbers, so the answer is the empty list.' },
  { id: 'sort', label: 'Sort', description: 'Sort ascending so every divisor appears before the numbers it can divide.' },
  { id: 'setup', label: 'Set up DP', description: 'Each number starts as a chain of length 1 with no parent.' },
  { id: 'outer', label: 'Next number', description: 'Consider the number at index i as the chain end.' },
  { id: 'compare', label: 'Test divisor', description: 'Check whether nums[i] is divisible by the earlier nums[j].' },
  { id: 'update', label: 'Extend chain', description: 'nums[j] divides nums[i] and gives a longer chain, so record it as the parent.' },
  { id: 'best', label: 'Best end', description: 'Pick the index whose chain is longest.' },
  { id: 'collect', label: 'Walk parents', description: 'Follow parent links back to the start of the chain.' },
  { id: 'done', label: 'Complete', description: 'Return the chain in ascending order.' },
]

// Official-constraint check for parsing; numbers must be distinct, within range and length.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let nums
  try {
    nums = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON array of distinct positive integers, for example [1,2,4,8].')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1 || nums.length > 1000) throw new Error('nums must have between 1 and 1000 numbers.')
  if (nums.some(value => !Number.isInteger(value) || value < 1 || value > 2000000000)) {
    throw new Error('Each number must be an integer from 1 to 2 × 10^9.')
  }
  if (new Set(nums).size !== nums.length) throw new Error('All numbers must be distinct.')
  return nums
}

// The real algorithm, unrestricted: returns the chain of values in ascending order.
export function largestDivisibleSubset(input) {
  if (input.length === 0) return []
  const nums = [...input].sort((a, b) => a - b)
  const n = nums.length
  const dp = new Array(n).fill(1)
  const parent = new Array(n).fill(-1)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] % nums[j] === 0 && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1
        parent[i] = j
      }
    }
  }
  let best = 0
  for (let k = 1; k < n; k++) if (dp[k] > dp[best]) best = k
  const chain = []
  for (let at = best; at !== -1; at = parent[at]) chain.push(nums[at])
  return chain.reverse()
}

export function buildTrace(input) {
  if (input.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step-by-step trace covers up to ${VISUAL_LIMIT} numbers. The solver itself has no such limit.`)
  }
  const frames = []
  const push = fields => frames.push({ sorted: [], dp: [], parent: [], i: null, j: null, divisible: null, improves: null, best: null, chain: [], result: null, ...fields })

  if (input.length === 0) {
    push({ phase: 'empty', activeLine: 2, result: [], why: 'The loop stops before it starts because there are no numbers. The only valid answer is the empty list.', message: 'No numbers: return the empty list.' })
    return { input, result: [], frames }
  }

  const nums = [...input].sort((a, b) => a - b)
  const n = nums.length
  push({ phase: 'sort', activeLine: 3, sorted: [...nums], why: `We do this step and repeat it for each number until every chain end is checked, so the answer is the longest chain. Sorting first means a divisor always appears before the numbers it can divide.`, message: `Sorted ascending: [${nums.join(', ')}].` })

  const dp = new Array(n).fill(1)
  const parent = new Array(n).fill(-1)
  push({ phase: 'setup', activeLine: 4, sorted: [...nums], dp: [...dp], parent: [...parent], why: 'Every number alone is already a chain of length 1, so each dp value starts at 1. No parent is known yet, so each parent is -1.', message: 'Start every chain at length 1 with no parent.' })

  for (let i = 0; i < n; i++) {
    push({ phase: 'outer', activeLine: 5, sorted: [...nums], dp: [...dp], parent: [...parent], i, why: `Next we make nums[${i}] = ${nums[i]} the end of a chain. We look back at every smaller number to see whether it can be the step before it.`, message: `Consider nums[${i}] = ${nums[i]} as the chain end.` })
    for (let j = 0; j < i; j++) {
      const divisible = nums[i] % nums[j] === 0
      const improves = divisible && dp[j] + 1 > dp[i]
      push({ phase: 'compare', activeLine: 7, sorted: [...nums], dp: [...dp], parent: [...parent], i, j, divisible, improves,
        why: `A chain can step from nums[${j}] to nums[${i}] only if nums[${i}] is divisible by nums[${j}]. Then the chain through nums[${j}] has length ${dp[j] + 1}, which we compare with the current ${dp[i]}.`,
        compare: { left: { label: `chain via ${nums[j]}`, value: dp[j] + 1 }, right: { label: 'current chain', value: dp[i] }, op: improves ? '>' : '<=', verdict: !divisible ? `${nums[i]} is not divisible by ${nums[j]}, so this step is skipped.` : improves ? 'Longer, so this divisor becomes the parent.' : 'Not longer, so the parent stays.' },
        message: `${nums[i]} % ${nums[j]} = ${nums[i] % nums[j]}${divisible ? ' (divisible)' : ''}${improves ? `, and chain ${dp[j] + 1} beats ${dp[i]}` : ''}.` })
      if (improves) {
        dp[i] = dp[j] + 1
        parent[i] = j
        push({ phase: 'update', activeLine: 8, sorted: [...nums], dp: [...dp], parent: [...parent], i, j, divisible, improves,
          why: `The chain through nums[${j}] is longer, so nums[${i}] takes that chain: its length becomes ${dp[i]} and its parent is nums[${j}].`,
          message: `dp[${i}] = ${dp[i]}, parent[${i}] = ${j}.` })
      }
    }
  }

  let best = 0
  for (let k = 1; k < n; k++) if (dp[k] > dp[best]) best = k
  push({ phase: 'best', activeLine: 9, sorted: [...nums], dp: [...dp], parent: [...parent], best, why: `The loop stops here because every chain end has been checked. The longest chain has length ${dp[best]}, so we start the walk back from its end.`, message: `Longest chain has length ${dp[best]}, ending at index ${best}.` })

  const chainIndices = []
  for (let at = best; at !== -1; at = parent[at]) {
    chainIndices.unshift(at)
    push({ phase: 'collect', activeLine: 10, sorted: [...nums], dp: [...dp], parent: [...parent], best, chain: [...chainIndices],
      why: `Backtrack along the parent links: nums[${at}] belongs to the chain, and its parent is the next step back. We keep going until a number has no parent.`,
      message: `Add ${nums[at]} to the chain.` })
  }

  const result = chainIndices.map(index => nums[index])
  push({ phase: 'done', activeLine: 11, sorted: [...nums], dp: [...dp], parent: [...parent], best, chain: [...chainIndices], result,
    why: 'The walk stops here because the parent link is -1, so there is nothing earlier in the chain. The values were collected from the end, so they are reversed into ascending order.',
    message: `Return [${result.join(', ')}].` })
  return { input, result, frames }
}

export const code = [
  'FUNCTION largestDivisibleSubset(nums)',
  '  IF nums is empty THEN RETURN []',
  '  sort nums ascending',
  '  dp ← all 1s; parent ← all −1',
  '  FOR i ← 0 TO n − 1',
  '    FOR j ← 0 TO i − 1',
  '      IF nums[i] mod nums[j] = 0 AND dp[j] + 1 > dp[i]',
  '        dp[i] ← dp[j] + 1; parent[i] ← j',
  '  best ← index of the largest dp value',
  '  follow parent links from best, collecting values',
  '  RETURN collected values in ascending order',
]

export const python = `def largestDivisibleSubset(nums):
    if not nums:
        return []
    nums = sorted(nums)
    n = len(nums)
    dp = [1] * n
    parent = [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                parent[i] = j
    best = max(range(n), key=lambda k: dp[k])
    result = []
    while best != -1:
        result.append(nums[best])
        best = parent[best]
    return result[::-1]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 8, 6: 9, 7: 10, 8: 11, 9: 13, 10: 15, 11: 18 }
