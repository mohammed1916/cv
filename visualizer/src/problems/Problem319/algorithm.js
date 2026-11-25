// Bulb k ends ON exactly when k has an odd number of divisors, i.e. when k is a perfect square.
// So the count of ON bulbs among 1..n is the number of squares i*i <= n, which is floor(sqrt(n)).
// Official constraint (verified against local-reference/leetcode/raw): 0 <= n <= 10^9.
// Visual limit (NOT an official constraint): the scene draws at most 40 bulbs; the count is always computed in full.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with ans = 0 and i = 1. Every bulb begins OFF.' },
  { id: 'check', label: 'Check i×i', description: 'Test whether i×i is still at most n.' },
  { id: 'count', label: 'Count square', description: 'Bulb i×i is toggled an odd number of times, so it ends ON. Count it and advance i.' },
  { id: 'exit', label: 'Loop ends', description: 'i×i is now greater than n, so there are no more squares to count.' },
  { id: 'done', label: 'Complete', description: 'Return the number of ON bulbs.' },
]

export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('n must be a whole number from 0 to 1000000000.')
  const n = Number(trimmed)
  if (n > 1e9) throw new Error('Keep n at most 1,000,000,000.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const push = fields => frames.push({ n, ...fields })
  let ans = 0
  let i = 1

  push({ phase: 'init', activeLine: 2, i: null, iSquared: null, ans, message: `Start with n = ${n}. ans = 0 and i = 1. Every bulb begins OFF.` })
  while (i * i <= n) {
    push({ phase: 'check', activeLine: 4, i, iSquared: i * i, ans, message: `Check: ${i}×${i} = ${i * i} ≤ ${n}, so bulb ${i * i} is a perfect square and ends ON.` })
    ans += 1
    push({ phase: 'count', activeLine: 5, i, iSquared: i * i, ans, message: `Count bulb ${i * i}: ans = ${ans}. Advance i to ${i + 1}.` })
    i += 1
    push({ phase: 'check', activeLine: 6, i, iSquared: i * i, ans, message: `Advanced: i = ${i}.` })
  }
  push({ phase: 'exit', activeLine: 4, i, iSquared: i * i, ans, message: `Check: ${i}×${i} = ${i * i} > ${n}, so the loop ends.` })
  push({ phase: 'done', activeLine: 7, i, iSquared: i * i, ans, message: `Done. ${ans} bulb${ans === 1 ? '' : 's'} stay ON: the perfect squares up to ${n}. Answer = floor(sqrt(${n})) = ${ans}.` })
  return { input: n, result: ans, frames }
}

export const code = [
  'FUNCTION bulbSwitcher(n)',
  '  ans ← 0',
  '  i ← 1',
  '  WHILE i × i ≤ n',
  '    ans ← ans + 1          (bulb i × i ends ON)',
  '    i ← i + 1',
  '  RETURN ans',
]

export const python = `def bulb_switcher(n):
    ans = 0
    i = 1
    while i * i <= n:
        ans += 1
        i += 1
    return ans`

// Pseudocode line -> the Python line that carries the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
