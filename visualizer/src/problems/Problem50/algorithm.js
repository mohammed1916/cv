// Binary exponentiation: read the bits of n from least significant upward. Each set bit multiplies
// the result by the current power of x, and the power is squared after every bit.
// Negative n is handled by replacing x with 1/x and n with -n.

export const phases = [
  { id: 'setup', label: 'Sign of n', description: 'If n is negative, use 1/x as the base and -n as the exponent.' },
  { id: 'init', label: 'Start', description: 'The result starts at 1 and the power starts at the base.' },
  { id: 'check', label: 'More bits?', description: 'Continue while the remaining exponent is above zero.' },
  { id: 'bit', label: 'Read bit', description: 'If the lowest bit of the remaining exponent is 1, the current power is needed.' },
  { id: 'multiply', label: 'Multiply', description: 'Multiply the result by the current power.' },
  { id: 'square', label: 'Square power', description: 'Square the power so it equals base raised to the next power of two.' },
  { id: 'shift', label: 'Drop bit', description: 'Halve the remaining exponent, which removes the bit just read.' },
  { id: 'done', label: 'Complete', description: 'Return the accumulated result.' },
]

// Official constraints: -100.0 < x < 100.0, n is an integer with -2^31 <= n <= 2^31 - 1,
// and x = 0 requires n > 0. The statement gives no bound on the answer, so huge results may show as Infinity.
export function parseInput(text) {
  const parts = String(text ?? '').trim().split(/[\s,]+/).filter(Boolean)
  if (parts.length !== 2) throw new Error('Enter x and n separated by a space or a comma, for example 2 10.')
  const x = Number(parts[0])
  const n = Number(parts[1])
  if (!Number.isFinite(x)) throw new Error('x must be a number.')
  if (!Number.isInteger(n)) throw new Error('n must be an integer.')
  if (!(x > -100 && x < 100)) throw new Error('x must satisfy -100 < x < 100.')
  if (n < -(2 ** 31) || n > 2 ** 31 - 1) throw new Error('n must be between -2^31 and 2^31 - 1.')
  if (x === 0 && n < 0) throw new Error('0 raised to a negative power is undefined.')
  return { x, n }
}

export function buildTrace({ x, n }) {
  const frames = []
  let base = x
  let remaining = n
  let flipped = false
  let result = 1
  let power = x
  const trail = [] // base^(2^k) for each bit k already processed

  const push = fields => frames.push({
    ...fields,
    x, n, base, flipped,
    remaining, result, power,
    trail: [...trail],
    why: fields.why,
    compare: fields.compare !== undefined ? fields.compare
      : fields.activeLine === 2
        ? { left: { label: 'Exponent n', value: n }, right: { label: 'Zero', value: 0 }, op: '<', verdict: n < 0 ? 'Negative, so flip the base to 1/x.' : 'Not negative, so x is used as given.' }
      : fields.activeLine === 5
      ? { left: { label: 'Remaining exponent', value: remaining }, right: { label: 'Zero', value: 0 }, op: '>', verdict: remaining > 0 ? 'Above zero, so keep reading bits.' : 'Not above zero, so stop.' }
      : fields.activeLine === 6 && fields.bit !== null
        ? { left: { label: 'Lowest bit', value: fields.bit }, right: { label: 'One', value: 1 }, op: '==', verdict: fields.bit === 1 ? 'Equal, so multiply in the power.' : 'Not equal, so skip the multiply.' }
        : null,
  })

  if (n < 0) {
    base = 1 / x
    remaining = -n
    flipped = true
    push({ why: `n is ${n}, so x is replaced by 1/x and the exponent becomes ${remaining}.`, phase: 'setup', activeLine: 2, bitIndex: -1, bit: null, message: `n = ${n} is negative. Use base 1/x = ${base} and exponent ${remaining}.` })
  } else {
    push({ why: `n = ${n} is not negative, so x^${n} uses x directly.`, phase: 'setup', activeLine: 2, bitIndex: -1, bit: null, message: `n = ${n} is not negative, so the base stays ${x}.` })
  }

  power = base
  push({ why: 'The empty product starts at 1, so no bit has changed it yet.', phase: 'init', activeLine: 3, bitIndex: -1, bit: null, message: 'Set result = 1.' })
  push({ why: `The power starts at the base ${power}, which is the base raised to 2^0.`, phase: 'init', activeLine: 4, bitIndex: -1, bit: null, message: `Set power = ${power}.` })

  let bitIndex = 0
  while (true) {
    push({ why: remaining > 0 ? `${remaining} still has bits to read, so the loop continues.` : 'Every bit has been read, so the loop stops.', phase: 'check', activeLine: 5, bitIndex, bit: null, message: remaining > 0 ? `Remaining exponent ${remaining} > 0, so read another bit.` : `Remaining exponent is 0, so stop.` })
    if (remaining <= 0) break

    const bit = remaining % 2
    if (bit === 1) {
      push({ why: `Bit ${bitIndex} of the exponent is 1, so base^${2 ** bitIndex} joins the answer.`, phase: 'bit', activeLine: 6, bitIndex, bit, message: `Bit ${bitIndex} is 1, so multiply the result by power ${power}.` })
      result *= power
      push({ why: `Multiply the result by ${power}, which is base^${2 ** bitIndex}.`, phase: 'multiply', activeLine: 6, bitIndex, bit, message: `result = ${result}.` })
    } else {
      push({ why: `Bit ${bitIndex} of the exponent is 0, so base^${2 ** bitIndex} is left out.`, phase: 'bit', activeLine: 6, bitIndex, bit, message: `Bit ${bitIndex} is 0, so skip the multiply.` })
    }

    power *= power
    trail.push({ bitIndex, power })
    push({ why: `Squaring gives base^${2 ** (bitIndex + 1)}, the power needed for the next bit.`, phase: 'square', activeLine: 7, bitIndex, bit, message: `Square the power to ${power}.` })

    remaining = Math.floor(remaining / 2)
    push({ why: `Halving the exponent drops bit ${bitIndex}, leaving ${remaining}.`, phase: 'shift', activeLine: 8, bitIndex, bit, message: `Halve the exponent to ${remaining}.` })
    bitIndex += 1
  }

  push({ why: `No bits remain, so the accumulated result ${result} is the answer.`, phase: 'done', activeLine: 9, bitIndex, bit: null, message: `Done. ${x}^${n} = ${result}.` })
  return { input: { x, n }, result, frames }
}

export const code = [
  'FUNCTION myPow(x, n)',
  '  IF n < 0 THEN x ← 1 / x and n ← -n',
  '  result ← 1',
  '  power ← x',
  '  WHILE n > 0',
  '    IF n is odd THEN result ← result × power',
  '    power ← power × power',
  '    n ← floor(n / 2)',
  '  RETURN result',
]

export const python = `def my_pow(x, n):
    if n < 0:
        x, n = 1 / x, -n
    result = 1
    power = x
    while n > 0:
        if n % 2 == 1:
            result *= power
        power *= power
        n //= 2
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 11 }
