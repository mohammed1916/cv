// Bottom-up DP: dp[i] is the fewest perfect squares whose sum is i.
export const phases = [
  { id: 'init', label: 'Start', description: 'dp[0] = 0; every other entry is unknown (∞) until computed.' },
  { id: 'outer', label: 'Target i', description: 'Choose the target sum i and compute dp[i].' },
  { id: 'try', label: 'Try square', description: 'Use sq² as the last square; the rest of the sum is i − sq², whose answer is already in dp.' },
  { id: 'update', label: 'Update dp[i]', description: 'Keep the smaller of the current dp[i] and dp[i − sq²] + 1.' },
  { id: 'done', label: 'Complete', description: 'Return dp[n].' },
]

// Official constraint, checked against local-reference/leetcode/raw/perfect-squares.json: 1 <= n <= 10^4.
// Visual limit: this page accepts n <= 100 because each frame stores a copy of the whole dp row.
// The solver table below covers the full official range.
export function parseInput(text) {
  const raw = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter n as a whole number, such as 12.')
  const n = Number(raw)
  if (n < 1) throw new Error('n must be at least 1.')
  if (n > 100) throw new Error('Visual limit: this page shows n up to 100. The official range goes to 10^4.')
  return n
}

// Solver: the same recurrence for every value up to limit, with no frames.
export function squaresTable(limit) {
  const dp = new Array(limit + 1).fill(Infinity)
  dp[0] = 0
  for (let i = 1; i <= limit; i++) {
    for (let sq = 1; sq * sq <= i; sq++) dp[i] = Math.min(dp[i], dp[i - sq * sq] + 1)
  }
  return dp
}

const shown = value => (value === Infinity ? '∞' : value)

export function buildTrace(n) {
  const dp = new Array(n + 1).fill(Infinity)
  dp[0] = 0
  const frames = []
  const push = fields => frames.push({ n, dp: [...dp], ...fields })
  push({ phase: 'init', activeLine: 2, i: null, sq: null, sqVal: null, candidate: null, improved: null, output: null,
    why: `We do this step and repeat it until dp[${n}] is filled. Here dp[0] = 0 is the empty sum, and every other entry is still unknown, so no square has been tried yet.`, compare: null,
    message: `dp[0] = 0; dp[1] to dp[${n}] start as ∞.` })
  for (let i = 1; i <= n; i++) {
    push({ phase: 'outer', activeLine: 3, i, sq: null, sqVal: null, candidate: null, improved: null, output: null,
      why: `Target ${i} comes next. Its answer depends only on smaller targets, which are already in dp, so dp[${i}] can be built from them.`, compare: null,
      message: `Target i = ${i}: find the fewest perfect squares that sum to ${i}.` })
    for (let sq = 1; sq * sq <= i; sq++) {
      const sqVal = sq * sq
      push({ phase: 'try', activeLine: 4, i, sq, sqVal, candidate: null, improved: null, output: null,
        why: `The square ${sqVal} is the last term in a sum of ${i}. Removing it leaves ${i} − ${sqVal} = ${i - sqVal}, and dp[${i - sqVal}] is already known.`, compare: null,
        message: `Try ${sqVal} = ${sq}² as the last square; the rest is ${i} − ${sqVal} = ${i - sqVal}.` })
      const before = dp[i]
      const candidate = dp[i - sqVal] + 1
      if (candidate < before) dp[i] = candidate
      push({ phase: 'update', activeLine: 5, i, sq, sqVal, candidate, before, improved: candidate < before, output: null,
        why: `Using ${sqVal} as the last square gives dp[${i - sqVal}] + 1 = ${shown(candidate)} squares for ${i}. dp[${i}] keeps the smaller of this and its current value.`,
        compare: { left: { label: `dp[${i - sqVal}] + 1`, value: shown(candidate) }, right: { label: `Current dp[${i}]`, value: shown(before) }, op: candidate < before ? '<' : '≥', verdict: candidate < before ? 'The candidate is smaller, so dp[' + i + '] improves.' : 'The candidate is not smaller, so dp[' + i + '] stays.' },
        message: `dp[${i}] = min(${shown(before)}, dp[${i - sqVal}] + 1) = min(${shown(before)}, ${shown(dp[i - sqVal])} + 1) = ${shown(dp[i])}.` })
    }
  }
  push({ phase: 'done', activeLine: 6, i: n, sq: null, sqVal: null, candidate: null, improved: null, output: dp[n],
    why: `The loop stops here because every target from 1 to ${n} has been filled. dp[${n}] = ${dp[n]} is the fewest squares that sum to ${n}.`, compare: null,
    message: `dp[${n}] = ${dp[n]}, so ${dp[n]} perfect square(s) sum to ${n}.` })
  return { input: n, result: dp[n], frames }
}

export const code = [
  'FUNCTION numSquares(n)',
  '  dp[0] ← 0; dp[1..n] ← ∞',
  '  FOR i ← 1 TO n DO',
  '    FOR sq ← 1 TO ⌊√i⌋ DO',
  '      dp[i] ← MIN(dp[i], dp[i − sq²] + 1)',
  '  RETURN dp[n]',
]

export const python = `import math

def num_squares(n):
    dp = [0] + [float('inf')] * n
    for i in range(1, n + 1):
        for sq in range(1, math.isqrt(i) + 1):
            dp[i] = min(dp[i], dp[i - sq * sq] + 1)
    return dp[n]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7 }
