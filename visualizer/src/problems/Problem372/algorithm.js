// Right-to-left digit processing: a^b = product over i of (a^(10^i))^(b[i]), all modulo 1337.
const MOD = 1337

export const phases = [
  { id: 'init', label: 'Start', description: 'Reduce the base modulo 1337 and start with result 1.' },
  { id: 'digit', label: 'Take digit', description: 'Move to the rightmost unprocessed exponent digit.' },
  { id: 'power', label: 'Digit power', description: 'Raise the current base power to this digit, reducing modulo 1337.' },
  { id: 'multiply', label: 'Accumulate', description: 'Multiply the result by this digit power, reducing modulo 1337.' },
  { id: 'shift', label: 'Shift base', description: 'Raise the base to the tenth power so it matches the next decimal place.' },
  { id: 'done', label: 'Complete', description: 'Return the accumulated result.' },
]

// Official constraints (checked against the local statement copy):
// 1 <= a <= 2^31 - 1, 1 <= b.length <= 2000, each b[i] in 0..9, and b has no leading zeros.
const MAX_BASE = 2147483647
const MAX_DIGITS = 2000

// Input text: "<base> ; <digits>", e.g. "47 ; 1,2,3,4" or "47 ; 1234".
export function parseInput(text) {
  const parts = String(text ?? '').split(';')
  if (parts.length !== 2) throw new Error('Enter the base, a semicolon, then the exponent digits, for example "47 ; 1,2,3,4".')
  const baseText = parts[0].trim()
  if (!/^\d+$/.test(baseText)) throw new Error('The base must be a positive integer.')
  const base = Number(baseText)
  if (base < 1 || base > MAX_BASE) throw new Error('The base must be between 1 and 2^31 - 1.')

  const tokens = parts[1].replace(/[[\]]/g, ' ').split(/[\s,]+/).filter(Boolean)
  const digitText = tokens.length === 1 && tokens[0].length > 1 ? tokens[0].split('') : tokens
  if (digitText.length === 0) throw new Error('Enter at least one exponent digit.')
  if (digitText.length > MAX_DIGITS) throw new Error('The exponent has at most 2000 digits.')
  if (!digitText.every(token => /^\d$/.test(token))) throw new Error('Each exponent entry must be a single digit 0-9.')
  if (digitText.length > 1 && digitText[0] === '0') throw new Error('The exponent must not have leading zeros.')
  return { base, digits: digitText.map(Number) }
}

// Returns {input, result, frames}. Each frame is a complete snapshot (copies, no shared arrays).
export function buildTrace({ base, digits }) {
  const frames = []
  const processed = []
  let current = base % MOD
  let result = 1

  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: '',
    compare: null,
    base: current,
    result,
    processed: [...processed],
    index: null,
    digit: null,
    power: null,
    ...extra,
  })

  snap('init', 2, `MOD = ${MOD}. Exponent digits are processed from the right.`, {
    why: `We do this step and repeat it for each exponent digit, from the right, until every digit has been used. First we fix the modulus MOD = ${MOD}, which keeps every number small.`,
  })
  snap('init', 3, `base = a mod ${MOD} = ${current}.`, {
    why: `Reduce the base first: a mod ${MOD} = ${current}. Reducing early does not change the final remainder, and it keeps the products small.`,
  })
  snap('init', 4, 'result = 1.', {
    why: 'result starts at 1, the empty product. Each digit will multiply its contribution into it.',
  })

  for (let i = digits.length - 1; i >= 0; i--) {
    const digit = digits[i]
    snap('digit', 5, `Take digit b[${i}] = ${digit}.`, {
      index: i,
      digit,
      why: `Take b[${i}] = ${digit}, the rightmost digit not yet used. Digits are read from the right so that each one is paired with the right power of 10.`,
    })

    let power = 1
    for (let step = 0; step < digit; step++) power = (power * current) % MOD
    snap('power', 6, `power = base^${digit} mod ${MOD} = ${power}.`, {
      index: i,
      digit,
      power,
      why: `This digit contributes base^${digit} mod ${MOD} = ${power}. The base here is already raised to 10^${digits.length - 1 - i} from the earlier shifts, so this is the factor for this decimal place.`,
    })

    result = (result * power) % MOD
    processed.push(digit)
    snap('multiply', 7, `result = result × power mod ${MOD} = ${result}.`, {
      index: i,
      digit,
      power,
      why: `Multiply this factor into the running product and reduce: result = result × ${power} mod ${MOD} = ${result}.`,
    })

    let next = 1
    for (let step = 0; step < 10; step++) next = (next * current) % MOD
    current = next
    snap('shift', 8, `base = base^10 mod ${MOD} = ${current}, the power for the next place to the left.`, {
      index: i,
      digit,
      power,
      why: `Moving one decimal place left multiplies the exponent by 10, so the base is raised to the tenth power: base^10 mod ${MOD} = ${current}. This is the factor for the next digit.`,
    })
  }

  snap('done', 9, `Return ${result}.`, {
    why: `The loop stops here because every exponent digit has been processed. The accumulated product, reduced modulo ${MOD}, is ${result}.`,
  })
  return { input: { base, digits: [...digits] }, result, frames }
}

export const code = [
  'FUNCTION superPow(a, b)',
  '  MOD ← 1337',
  '  base ← a mod MOD',
  '  result ← 1',
  '  FOR i FROM last digit DOWN TO first digit',
  '    power ← base^b[i] mod MOD',
  '    result ← result × power mod MOD',
  '    base ← base^10 mod MOD',
  '  RETURN result',
]

export const python = `def super_pow(a, b):
    MOD = 1337
    base = a % MOD
    result = 1
    for digit in reversed(b):
        power = pow(base, digit, MOD)
        result = result * power % MOD
        base = pow(base, 10, MOD)
    return result`

// Pseudocode line -> Python line. The two lists correspond one-to-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
