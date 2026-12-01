// Interval DP: dp[lo][hi] is the least money that guarantees a win when the picked number is in [lo, hi].
// Choosing guess `pivot` costs pivot, and the adversary forces the more expensive side.

export const phases = [
  { id: 'init', label: 'Start', description: 'Every interval with lo >= hi costs 0, so the table starts at zero.' },
  { id: 'new_interval', label: 'Next interval', description: 'Pick the next interval [lo, hi], shortest first, and reset its best cost.' },
  { id: 'try_pivot', label: 'Try pivot', description: 'Guess pivot: pay pivot plus the more expensive of the two remaining sides.' },
  { id: 'better', label: 'New best', description: 'This pivot gives a smaller worst-case cost, so keep it.' },
  { id: 'commit', label: 'Store', description: 'Write the best cost into dp[lo][hi].' },
  { id: 'done', label: 'Complete', description: 'Return dp[1][n].' },
]

// Official constraint (checked against the local statement copy): 1 <= n <= 200.
// The trace emits one frame per pivot only for n <= DETAIL_LIMIT; larger n keeps one frame
// per interval so the trace stays small. The answer is computed the same way in both modes.
export const DETAIL_LIMIT = 30

export function parseInput(text) {
  const value = String(text ?? '').trim()
  if (!/^\d+$/.test(value)) throw new Error('Enter n as a whole number, for example 12.')
  const n = Number(value)
  if (n < 1 || n > 200) throw new Error('n must be between 1 and 200.')
  return n
}

// Returns {input, result, frames}. Frames are snapshots: `table` is a fresh list of committed
// [lo, hi, value] entries (null in summary mode), never a shared mutable array.
export function buildTrace(n) {
  const detailed = n <= DETAIL_LIMIT
  const dp = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0))
  const committed = []
  const frames = []
  let current = { length: 0, lo: 0, hi: 0, pivot: null, left: null, right: null, cost: null, best: null, bestPivot: null }

  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: '',
    compare: null,
    n,
    ...current,
    table: detailed ? committed.map(entry => [...entry]) : null,
    result: null,
    ...extra,
  })

  snap('init', 2, `dp is zero for every interval with lo >= hi. Computing intervals of length 2..${n}.`, {
    why: `We do this step and repeat it for every interval, shortest first, until the whole range [1, ${n}] has its answer. Intervals with one number cost nothing, because the pick is already known, so the table starts at zero.`,
  })

  for (let length = 2; length <= n; length++) {
    for (let lo = 1; lo <= n - length + 1; lo++) {
      const hi = lo + length - 1
      current = { length, lo, hi, pivot: null, left: null, right: null, cost: null, best: Infinity, bestPivot: null }
      snap('new_interval', 5, `Interval [${lo}, ${hi}] (length ${length}). Best cost starts at infinity.`, {
        why: `Interval [${lo}, ${hi}] has length ${length}. Its best cost starts at infinity, so the first guess we try always becomes the best so far.`,
      })

      for (let pivot = lo; pivot <= hi; pivot++) {
        const left = dp[lo][pivot - 1]
        const right = dp[pivot + 1][hi]
        const cost = pivot + Math.max(left, right)
        if (detailed) {
          current = { ...current, pivot, left, right, cost }
          snap('try_pivot', 8, `Guess ${pivot}: cost = ${pivot} + max(dp[${lo}][${pivot - 1}]=${left}, dp[${pivot + 1}][${hi}]=${right}) = ${cost}.`, {
            why: `Guess ${pivot}. A wrong guess costs ${pivot}, and the adversary then keeps the costlier side, so we add the larger of dp[${lo}][${pivot - 1}] = ${left} and dp[${pivot + 1}][${hi}] = ${right}.`,
            compare: { left: { label: 'Left side', value: left }, right: { label: 'Right side', value: right }, op: left >= right ? '>=' : '<', verdict: `The adversary keeps the larger side, so this guess costs ${pivot} + ${Math.max(left, right)} = ${cost}.` },
          });
        }
        if (cost < current.best) {
          const previousBest = current.best
          current = { ...current, best: cost, bestPivot: pivot, pivot, left, right, cost }
          if (detailed) snap('better', 9, `${cost} beats the previous best, so the best guess is now ${pivot}.`, {
            why: `${cost} is less than the best ${previousBest}, so guess ${pivot} has a smaller worst-case cost. It becomes the best guess for [${lo}, ${hi}].`,
            compare: { left: { label: 'This guess', value: cost }, right: { label: 'Best so far', value: previousBest }, op: '<', verdict: 'Smaller worst case, so it replaces the best.' },
          })
        }
      }

      dp[lo][hi] = current.best
      committed.push([lo, hi, current.best])
      current = { ...current, pivot: current.bestPivot }
      snap('commit', 10, `dp[${lo}][${hi}] = ${current.best} using guess ${current.bestPivot}.`, {
        why: `The best guess for [${lo}, ${hi}] is ${current.bestPivot}, with worst-case cost ${current.best}. Storing it in dp lets the longer intervals reuse this answer.`,
      })
    }
  }

  const result = n === 1 ? 0 : dp[1][n]
  current = { length: n, lo: 1, hi: n, pivot: null, left: null, right: null, cost: null, best: result, bestPivot: null }
  snap('done', 11, `Return dp[1][${n}] = ${result}.`, {
    result,
    why: n === 1
      ? 'The loop stops here because n is 1, so the pick is already known and no money is needed. Return 0.'
      : `The loop stops here because every interval, up to the full range, has its stored answer. dp[1][${n}] = ${result} is the least money that guarantees a win.`,
  })
  return { input: n, result, frames }
}

export const code = [
  'FUNCTION getMoneyAmount(n)',
  '  dp[lo][hi] ← 0 for every interval with lo ≥ hi',
  '  FOR length ← 2 TO n',
  '    FOR lo ← 1 TO n − length + 1',
  '      hi ← lo + length − 1',
  '      best ← ∞',
  '      FOR pivot ← lo TO hi',
  '        cost ← pivot + max(dp[lo][pivot − 1], dp[pivot + 1][hi])',
  '        IF cost < best THEN best ← cost',
  '      dp[lo][hi] ← best',
  '  RETURN dp[1][n]',
]

export const python = `def get_money_amount(n):
    dp = [[0] * (n + 2) for _ in range(n + 2)]
    for length in range(2, n + 1):
        for lo in range(1, n - length + 2):
            hi = lo + length - 1
            best = float('inf')
            for pivot in range(lo, hi + 1):
                cost = pivot + max(dp[lo][pivot - 1], dp[pivot + 1][hi])
                if cost < best:
                    best = cost
            dp[lo][hi] = best
    return dp[1][n]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 11, 11: 12 }
