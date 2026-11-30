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
    n, current, divisions: history.length - 1, history: [...history], remainder: current > 0 ? current % 3 : null, result: null, compare: null, ...fields,
  })

  const idea = 'We do this step and repeat it until the value is no longer divisible by 3. Each pass divides out one factor of 3.'
  if (n <= 0) {
    push({ phase: 'guard', activeLine: 2, why: `${idea} First, the sign check: ${n} is not positive, and a power of three is always positive.`, message: `${n} is not positive, so it cannot be a power of three.` })
    push({ phase: 'done', activeLine: 2, result: false, why: `The loop stops here before it starts, because the guard already rejected ${n}. Return false.`, message: 'Return false.' })
    return { input: n, result: false, frames }
  }

  push({ phase: 'guard', activeLine: 2, why: `${idea} The guard passes first: ${n} is positive, so the divide loop can run.`, message: `${n} is positive. Start dividing.` })
  while (current % 3 === 0) {
    push({ phase: 'test', activeLine: 3, why: `${current} leaves remainder 0 when divided by 3, so it still has a factor of 3 to remove.`,
      compare: { left: { label: 'Remainder', value: current % 3 }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Divisible, so the loop divides again.' },
      message: `${current} mod 3 = 0, so keep dividing.` })
    current /= 3
    history.push(current)
    push({ phase: 'divide', activeLine: 4, why: `Dividing removes one factor of 3: ${history[history.length - 2]} / 3 = ${current}.`, message: `${history[history.length - 2]} / 3 = ${current}.` })
  }
  push({ phase: 'test', activeLine: 3, why: `The loop stops here because ${current} leaves remainder ${current % 3}, not 0, so no more factors of 3 can be removed.`,
    compare: { left: { label: 'Remainder', value: current % 3 }, right: { label: 'Zero', value: 0 }, op: '≠', verdict: 'Not divisible, so the loop stops.' },
    message: `${current} mod 3 = ${current % 3}, so the loop stops.` })
  const result = current === 1
  push({ phase: 'done', activeLine: 5, result,
    why: result
      ? `The loop stopped at ${current}, and exactly 1 is what remains when ${n} is a power of three.`
      : `The loop stops here at ${current}, which is not 1, so ${n} is not a power of three.`,
    compare: { left: { label: 'Value left', value: current }, right: { label: 'Target', value: 1 }, op: result ? '=' : '≠', verdict: result ? 'Exactly 1, so true.' : 'Not 1, so false.' },
    message: result ? 'Reached exactly 1: this is a power of three.' : `Stopped at ${current}, not 1: not a power of three.` })
  return { input: n, result, frames }
}
