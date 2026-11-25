// Bottom-up table: each F(i) is stored from the two entries before it.

export const phases = [
  { id: 'init', label: 'Start table', description: 'Create the table with F(0)=0 and F(1)=1.' },
  { id: 'base', label: 'Base case', description: 'n is 0 or 1, so the answer is n itself.' },
  { id: 'loop', label: 'Loop check', description: 'Check whether the next index is still at or below n.' },
  { id: 'compute', label: 'Fill entry', description: 'Store F(i) = F(i-1) + F(i-2) in the next table slot.' },
  { id: 'done', label: 'Complete', description: 'Return the last table entry.' },
]

// Official constraint: 0 <= n <= 30 (checked against the local statement copy).
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a whole number.')
  const n = Number(raw)
  if (n > 30) throw new Error('The problem allows n up to 30.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const dp = []
  const push = fields => frames.push({ n, dp: [...dp], result: null, ...fields })

  if (n < 2) {
    dp.push(...[0, 1].slice(0, n + 1))
    push({ phase: 'base', i: n, activeLine: 2, message: `n = ${n} is a base case, so F(${n}) = ${n}.` })
    push({ phase: 'done', i: n, activeLine: 2, result: n, message: `Return ${n}.` })
    return { input: n, result: n, frames }
  }

  dp.push(0, 1)
  push({ phase: 'init', i: 1, activeLine: 3, message: 'Create the table with F(0)=0 and F(1)=1.' })
  for (let i = 2; i <= n; i++) {
    push({ phase: 'loop', i, activeLine: 4, message: `Check i = ${i} against n = ${n}.` })
    dp.push(dp[i - 1] + dp[i - 2])
    push({ phase: 'compute', i, activeLine: 5, message: `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.` })
  }
  push({ phase: 'loop', i: n + 1, activeLine: 4, message: `i = ${n + 1} is past n, so the loop stops.` })
  push({ phase: 'done', i: n, activeLine: 6, result: dp[n], message: `Return F(${n}) = ${dp[n]}.` })
  return { input: n, result: dp[n], frames }
}

export const code = [
  'FUNCTION fib(n)',
  '  IF n < 2 THEN RETURN n',
  '  dp ← [0, 1]',
  '  FOR i FROM 2 TO n',
  '    dp[i] ← dp[i-1] + dp[i-2]',
  '  RETURN dp[n]',
]

export const python = `def fib(n):
    if n < 2:
        return n
    dp = [0, 1]
    for i in range(2, n + 1):
        dp.append(dp[i - 1] + dp[i - 2])
    return dp[n]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7 }
