// A positive power of two has exactly one set bit. Subtracting 1 flips that bit and
// every bit below it, so n AND (n - 1) is 0 exactly when n is a power of two.

export const phases = [
  { id: 'check', label: 'Check sign', description: 'A value of 0 or less can never be a power of two, so test n <= 0 first.' },
  { id: 'early-false', label: 'Return false', description: 'n is not positive, so the answer is false without any bit work.' },
  { id: 'show-minus-one', label: 'Compute n - 1', description: 'Subtracting one flips the lowest set bit of n and every bit below it.' },
  { id: 'and-bit', label: 'AND, bit by bit', description: 'Combine the bits of n and n - 1 at one position. Only a shared 1 survives.' },
  { id: 'result', label: 'Result', description: 'If the AND is 0, n has no shared set bits and is a power of two.' },
]

// Authored input format: one integer. The bounds are the usual signed 32-bit limits
// used as parse-time checks; they are not verified against the statement archive.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (!/^-?\d+$/.test(source)) throw new Error('Enter a single integer, for example 64 or -16.')
  const n = Number(source)
  if (n < -2147483648 || n > 2147483647) throw new Error('Use an integer between -2147483648 and 2147483647.')
  return n
}

function bitLength(n) {
  return n.toString(2).length
}

export function buildTrace(n) {
  const frames = []
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message,
    n, m: null, width: n > 0 ? bitLength(n) : 0, bit: -1, bitA: null, bitB: null, bitR: null, andBits: [], andValue: null, result: null,
    ...extra,
  })

  push('check', 2, `Is n = ${n} at most 0?`)
  if (n <= 0) {
    push('early-false', 2, `n = ${n} is at most 0, so it is not a power of two. Return false.`, { result: false })
    return { input: n, result: false, frames }
  }

  const m = n - 1
  const width = bitLength(n)
  push('show-minus-one', 3, `Compute n - 1 = ${m}. Binary n = ${n.toString(2).padStart(width, '0')}, n - 1 = ${m.toString(2).padStart(width, '0')}.`,
    { m, width })

  const andBits = Array(width).fill(null)
  for (let i = width - 1; i >= 0; i--) {
    const a = (n >> i) & 1
    const b = (m >> i) & 1
    const r = a & b
    andBits[width - 1 - i] = r
    push('and-bit', 4, `Bit ${i}: ${a} AND ${b} = ${r}.`, { m, width, bit: i, bitA: a, bitB: b, bitR: r, andBits: [...andBits] })
  }

  const andValue = n & m
  const result = andValue === 0
  push('result', 5, result
    ? `n AND (n - 1) = ${andValue}, so ${n} is a power of two.`
    : `n AND (n - 1) = ${andValue} is not 0, so ${n} is not a power of two.`,
  { m, width, andBits: [...andBits], andValue, result })
  return { input: n, result, frames }
}

export const code = [
  'FUNCTION isPowerOfTwo(n)',
  '  IF n ≤ 0 THEN RETURN false',
  '  m ← n − 1',
  '  andValue ← n AND m',
  '  RETURN andValue = 0',
]

export const python = `def is_power_of_two(n):
    if n <= 0:
        return False
    m = n - 1
    and_value = n & m
    return and_value == 0`

// Pseudocode line -> Python line, for every line a frame can highlight.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6 }
