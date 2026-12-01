// Sum of two integers with bit operations: XOR adds without carries, AND finds the carries,
// and a left shift moves each carry one place. Repeat until no carry remains.
// Official constraint (verified against the cached statement): -1000 <= a, b <= 1000.
// Arithmetic uses JavaScript 32-bit integer operators, the same width as the classic 32-bit solution.

export const phases = [
  { id: 'start', label: 'Binary view', description: 'Show a and b as 32-bit two\'s-complement patterns.' },
  { id: 'check', label: 'Carry left?', description: 'While b is not 0, a carry still has to be added.' },
  { id: 'xor', label: 'XOR', description: 'a XOR b is the sum without the carries.' },
  { id: 'carry', label: 'AND and shift', description: '(a AND b) shifted left by one is the carry for the next round.' },
  { id: 'update', label: 'Replace', description: 'The partial sum becomes a, and the carry becomes b.' },
  { id: 'complete', label: 'Complete', description: 'b is 0, so a holds the sum.' },
]

// Parses "a, b" (or "a b") as two integers in the official range.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  const match = raw.match(/^(-?\d+)\s*[, ]\s*(-?\d+)$/)
  if (!match) throw new Error('Enter two integers, for example "127, 65".')
  const a = Number(match[1])
  const b = Number(match[2])
  if (a < -1000 || a > 1000 || b < -1000 || b > 1000) throw new Error('a and b must be between -1000 and 1000.')
  return { a, b }
}

const bits = value => (value >>> 0).toString(2).padStart(32, '0')

// The real algorithm, unrestricted by the visual range (32-bit integer semantics).
export function getSum(a, b) {
  let x = a
  let y = b
  while (y !== 0) {
    const partial = x ^ y
    const carry = (x & y) << 1
    x = partial
    y = carry
  }
  return x
}

export function buildTrace({ a, b }) {
  const frames = []
  const push = fields => frames.push({ x: null, y: null, partial: null, carry: null, round: 0, result: null, why: '', compare: null, ...fields,
    xBits: fields.x === null || fields.x === undefined ? null : bits(fields.x),
    yBits: fields.y === null || fields.y === undefined ? null : bits(fields.y) })

  push({ phase: 'start', activeLine: 1, x: a, y: b,
    why: `We do this step and repeat it until no carry is left: XOR adds the bits, AND finds the carries, and the carries shift left. Here a = ${a} and b = ${b} are read as 32-bit patterns before the first round.`,
    message: `a = ${a}, b = ${b}. Work with their 32-bit patterns.` })

  let x = a
  let y = b
  let round = 0
  for (;;) {
    push({ phase: 'check', activeLine: 2, x, y, round,
      why: y === 0
        ? `Check b: it is 0, so no carry is left to add.`
        : `Check b: it is ${y}, not 0, so a carry still has to be added and another round is needed.`,
      compare: { left: { label: 'b', value: y }, right: { label: 'Zero', value: 0 }, op: y === 0 ? '=' : '≠', verdict: y === 0 ? 'No carry is left, so the loop stops.' : 'A carry is left, so the loop continues.' },
      message: y === 0 ? 'b is 0, so no carry is left.' : `b = ${y} is not 0, so keep going.` })
    if (y === 0) break
    round++
    const partial = x ^ y
    push({ phase: 'xor', activeLine: 3, x, y, partial, round,
      why: `XOR adds each bit column without carrying: ${x} XOR ${y} = ${partial}. Columns where both bits are 1 come out as 0 here, and they are handled by the carry step.`,
      message: `partial = a XOR b = ${partial}.` })
    const carry = (x & y) << 1
    push({ phase: 'carry', activeLine: 4, x, y, partial, carry, round,
      why: `AND finds the columns where both bits are 1, which are the positions that carry. Shifting left by one moves each carry to the next column: (${x} AND ${y}) << 1 = ${carry}.`,
      message: `carry = (a AND b) << 1 = ${carry}.` })
    x = partial
    y = carry
    push({ phase: 'update', activeLine: 6, x, y, partial, carry, round,
      why: `The partial sum becomes a and the carry becomes b, so the next round adds them together. Now a = ${x} and b = ${y}.`,
      message: `a = ${x}, b = ${y}.` })
  }

  push({ phase: 'complete', activeLine: 7, x, y, round, result: x,
    why: `The loop stops here because b is 0, so there is no carry left to add. The sum sits in a: ${x}.`,
    message: `Return ${x}.` })
  return { input: { a, b }, result: x, frames }
}

export const code = [
  'FUNCTION getSum(a, b)',
  '  WHILE b ≠ 0',
  '    partial ← a XOR b',
  '    carry ← (a AND b) << 1',
  '    a ← partial',
  '    b ← carry',
  '  RETURN a',
]

export const python = `def getSum(a, b):
    mask = 0xFFFFFFFF
    while b & mask:
        partial = (a ^ b) & mask
        carry = ((a & b) << 1) & mask
        a = partial
        b = carry
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8 }
