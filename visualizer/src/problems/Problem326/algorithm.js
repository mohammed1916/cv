// Repeatedly divide by three while the remainder is zero. A positive power of three
// divides down to exactly 1. In base 3 it is a 1 followed only by zeros, and each division
// removes one trailing zero.

export const phases = [
  { id: 'guard', label: 'Guard', description: 'Zero and negative numbers are never powers of three.' },
  { id: 'test', label: 'Test remainder', description: 'Check whether the current value is divisible by 3.' },
  { id: 'divide', label: 'Divide by 3', description: 'Divisible: replace the value with value / 3 and test again.' },
  { id: 'done', label: 'Complete', description: 'The loop stopped. The answer is true only if the value is exactly 1.' },
]

export const code = [
  'FUNCTION isPowerOfThree(n)',
  '  IF n <= 0 THEN RETURN false',
  '  WHILE n MOD 3 = 0',
  '    n ← n / 3',
  '  RETURN n = 1',
]

export const python = `def is_power_of_three(n):
    if n <= 0:
        return False
    while n % 3 == 0:
        n //= 3
    return n == 1`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6 }

// Official constraint (checked against the local statement): -2^31 <= n <= 2^31 - 1.
const MIN_N = -(2 ** 31)
const MAX_N = 2 ** 31 - 1

// Accepts { "n": 27 } or a bare integer.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let value
  try {
    const data = JSON.parse(raw)
    value = typeof data === 'number' ? data : data?.n
  } catch {
    value = Number(raw)
  }
  if (!Number.isInteger(value)) throw new Error('Use { "n": integer }.')
  if (value < MIN_N || value > MAX_N) throw new Error('n must satisfy -2^31 <= n <= 2^31 - 1.')
  return value
}

export function buildTrace(n) {
  const frames = []
  const history = [n]
  let current = n
  const push = fields => frames.push({
    n, current, divisions: history.length - 1, history: [...history], remainder: current > 0 ? current % 3 : null, result: null, ...fields,
  })

  if (n <= 0) {
    push({ phase: 'guard', activeLine: 2, message: `${n} is not positive, so it cannot be a power of three.` })
    push({ phase: 'done', activeLine: 2, result: false, message: 'Return false.' })
    return { input: n, result: false, frames }
  }

  push({ phase: 'guard', activeLine: 2, message: `${n} is positive. Start dividing.` })
  while (current % 3 === 0) {
    push({ phase: 'test', activeLine: 3, message: `${current} mod 3 = 0, so keep dividing.` })
    current /= 3
    history.push(current)
    push({ phase: 'divide', activeLine: 4, message: `${history[history.length - 2]} / 3 = ${current}.` })
  }
  push({ phase: 'test', activeLine: 3, message: `${current} mod 3 = ${current % 3}, so the loop stops.` })
  const result = current === 1
  push({ phase: 'done', activeLine: 5, result,
    message: result ? 'Reached exactly 1: this is a power of three.' : `Stopped at ${current}, not 1: not a power of three.` })
  return { input: n, result, frames }
}
