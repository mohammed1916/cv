// Each multiple of 5 contributes one factor of 5 to n!, each multiple of 25 one more, and so on.
// Summing floor(n / 5^k) over k counts the factors of 5, which equals the trailing zeros.
export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with zero trailing zeros and the first divisor, 5.' },
  { id: 'check', label: 'Divisor test', description: 'Continue while the divisor is still at most n, so at least one multiple exists.' },
  { id: 'add', label: 'Count multiples', description: 'Add floor(n / divisor): the multiples of the divisor up to n.' },
  { id: 'grow', label: 'Next power of five', description: 'Multiply the divisor by 5 to count multiples of 25, 125, and so on.' },
  { id: 'done', label: 'Result', description: 'The divisor has passed n, so the running count is the answer.' },
]

// Official constraint (verified against local-reference/leetcode/raw/factorial-trailing-zeroes.json): 0 <= n <= 10^4.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter a whole number from 0 to 10000.')
  const value = Number(raw)
  if (value > 10000) throw new Error('Enter a whole number from 0 to 10000.')
  return value
}

export function buildTrace(n) {
  const frames = []
  let zeros = 0
  let divisor = 5
  const frame = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, n, divisor, zeros, quotient: null, why: null, compare: null, ...extra,
  })

  frame('start', 2, `Start with 0 zeros for ${n}!, and divide by 5 first.`, { why: `We do this step and repeat until the divisor passes ${n}. Trailing zeros come from factors of 10, and factors of 5 are the scarcer partner, so counting 5s is enough.` })
  for (;;) {
    frame('check', 4, divisor <= n ? `${divisor} ≤ ${n}, so some number up to ${n} has ${divisor} as a factor.` : `${divisor} is greater than ${n}, so the loop ends.`, { why: divisor <= n ? `${divisor} is at most ${n}, so at least one number from 1 to ${n} is a multiple of ${divisor}. Keep counting.` : `The loop stops here because ${divisor} is greater than ${n}, so no number up to ${n} is a multiple of ${divisor}.`, compare: { left: { label: 'Divisor', value: divisor }, right: { label: 'n', value: n }, op: divisor <= n ? '<=' : '>', verdict: divisor <= n ? 'Keep counting.' : 'Stop counting.' } })
    if (divisor > n) break
    const quotient = Math.floor(n / divisor)
    zeros += quotient
    frame('add', 5, `${n} ÷ ${divisor} gives ${quotient} multiples, so add ${quotient} to the count.`, { quotient, why: `Dividing ${n} by ${divisor} counts the multiples of ${divisor} up to ${n}. Each one adds a factor of 5 to ${n}!, so ${quotient} more zeros.` })
    divisor *= 5
    frame('grow', 6, `Next divisor is ${divisor}.`, { quotient, why: `Numbers divisible by ${divisor} carry one more factor of 5 than the ones counted so far, so the divisor becomes ${divisor}.` })
  }
  frame('done', 7, `Done. ${n}! ends with ${zeros} zeros.`, { why: `The loop stopped because the divisor passed ${n}. Every power of five up to ${n} has been counted, giving ${zeros} zeros.` })
  return { input: n, result: zeros, frames }
}

export const code = [
  'FUNCTION trailingZeroes(n)',
  '  zeros ← 0',
  '  divisor ← 5',
  '  WHILE divisor ≤ n',
  '    zeros ← zeros + floor(n / divisor)',
  '    divisor ← divisor × 5',
  '  RETURN zeros',
]

export const python = `def trailing_zeroes(n):
    zeros = 0
    divisor = 5
    while divisor <= n:
        zeros += n // divisor
        divisor *= 5
    return zeros`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
