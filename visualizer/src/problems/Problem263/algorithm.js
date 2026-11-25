// Ugly Number: a positive integer is ugly when its only prime factors are 2, 3 and 5.
// Divide out every 2, then every 3, then every 5. The number is ugly exactly when 1 remains.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with the given number and the factor list 2, 3, 5.' },
  { id: 'reject', label: 'Reject', description: 'Zero and negative numbers are never ugly.' },
  { id: 'factor', label: 'Try factor', description: 'Move to the next allowed factor. Divide while it still divides the value.' },
  { id: 'divide', label: 'Divide out', description: 'The factor divides the value, so divide it out and check again.' },
  { id: 'done', label: 'Complete', description: 'Ugly means the value is 1 after all allowed factors are removed.' },
]

// Official constraint (checked against local-reference/leetcode/raw): -2^31 <= n <= 2^31 - 1.
const INT32_MIN = -(2 ** 31)
const INT32_MAX = 2 ** 31 - 1

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let value
  if (raw.startsWith('[')) {
    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch {
      throw new Error('Input must be an integer, or a one-item array such as [14].')
    }
    if (!Array.isArray(parsed) || parsed.length !== 1) throw new Error('Input must be a one-item array such as [14].')
    value = parsed[0]
  } else {
    if (!/^-?\d+$/.test(raw)) throw new Error('Input must be an integer, or a one-item array such as [14].')
    value = Number(raw)
  }
  if (!Number.isInteger(value) || value < INT32_MIN || value > INT32_MAX) throw new Error('n must be a 32-bit signed integer.')
  return value
}

export function buildTrace(n) {
  const frames = []
  const push = fields => frames.push({ factor: null, value: n, output: null, ...fields })

  push({ phase: 'init', activeLine: 1, message: `Try dividing ${n} by 2, then 3, then 5.` })
  if (n <= 0) {
    push({ phase: 'reject', activeLine: 2, output: false, message: `${n} is not positive, so it is not ugly.` })
    return { input: n, result: false, frames }
  }

  let value = n
  for (const factor of [2, 3, 5]) {
    push({ phase: 'factor', activeLine: 3, factor, value, message: `Factor ${factor}: ${value} ${value % factor === 0 ? 'is divisible' : 'is not divisible'} by ${factor}.` })
    while (value % factor === 0) {
      value /= factor
      push({ phase: 'divide', activeLine: 5, factor, value, message: `Divide by ${factor}; ${value} remains.` })
    }
  }

  const ugly = value === 1
  push({
    phase: 'done', activeLine: 6, factor: null, value, output: ugly,
    message: ugly ? 'Only 2, 3 and 5 divided it out, so the number is ugly.' : `${value} is left over, a prime factor other than 2, 3 and 5.`,
  })
  return { input: n, result: ugly, frames }
}

export const code = [
  'FUNCTION isUgly(n)',
  '  IF n ≤ 0 THEN RETURN false',
  '  FOR EACH factor IN [2, 3, 5]',
  '    WHILE n mod factor = 0',
  '      n ← n / factor',
  '  RETURN n = 1',
]

export const python = `def is_ugly(n):
    if n <= 0:
        return False
    for factor in (2, 3, 5):
        while n % factor == 0:
            n //= factor
    return n == 1`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7 }
