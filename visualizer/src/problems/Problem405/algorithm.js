// Convert to Hex: repeatedly take the lowest nibble of a 32-bit two's-complement value.
// The value is kept as a plain number; nibbles are taken with MOD 16 and DIV 16.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the signed 32-bit number and prepare the hex digit alphabet.' },
  { id: 'zero', label: 'Zero', description: 'Zero is its own hex string.' },
  { id: 'twos', label: 'Two complement', description: 'A negative number is viewed as its unsigned 32-bit value by adding 2^32.' },
  { id: 'digit', label: 'Take nibble', description: 'The lowest four bits give the next hex digit, appended in reverse order.' },
  { id: 'shift', label: 'Shift right', description: 'Drop those four bits by dividing the working value by 16.' },
  { id: 'done', label: 'Complete', description: 'Reverse the collected digits and return the string.' },
]

const DIGITS = '0123456789abcdef'

// Official constraints: -2^31 <= num <= 2^31 - 1 (verified against local-reference/leetcode/raw).
// The meta description calls the problem non-negative, but the statement and presets use signed values.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^-?\d+$/.test(trimmed)) throw new Error('Enter a whole number, for example 26 or -482.')
  const num = Number(trimmed)
  if (num < -(2 ** 31) || num > 2 ** 31 - 1) throw new Error('The number must be between -2147483648 and 2147483647.')
  return num
}

export function buildTrace(num) {
  const frames = []
  const out = []
  const snap = fields => frames.push({ ...fields, out: [...out] })
  snap({ phase: 'init', value: num, digit: null, activeLine: 1,
    why: 'We do this step and repeat it until the working value reaches 0: take the lowest four bits as one hex digit, drop them, and repeat. Negative numbers first become their 32-bit unsigned form. Here we start with the given number.', message: `Start with num = ${num}.` })

  if (num === 0) {
    snap({ phase: 'zero', value: 0, digit: null, activeLine: 2,
      why: 'The number is exactly 0, so no digit loop is needed. The hex string for zero is "0".', message: 'Zero converts to "0".' })
    snap({ phase: 'done', value: 0, digit: null, activeLine: 9,
      why: 'The loop stops here before it starts because the input is 0. The answer is "0".', message: 'Done: "0".' })
    return { input: num, result: '0', frames }
  }

  let value = num
  if (num < 0) {
    value = num + 2 ** 32
    snap({ phase: 'twos', value, digit: null, activeLine: 4,
      why: `The number ${num} is below 0, so its bit pattern is read as unsigned 32-bit. Adding 2^32 gives ${value}, which has the same bits and is non-negative.`,
      compare: { left: { label: 'Number', value: num }, right: { label: 'Zero', value: 0 }, op: '<', verdict: 'Negative, so convert to two\'s complement first.' }, message: `Negative: add 2^32 to get the unsigned value ${value}.` })
  }

  while (value > 0) {
    const digit = DIGITS[value % 16]
    out.push(digit)
    snap({ phase: 'digit', value, digit, activeLine: 7,
      why: `The lowest four bits of ${value} give ${value % 16}, which is digit '${digit}' in base 16. It is appended now, so the digits are collected from least significant to most significant.`,
      message: `${value} MOD 16 = ${value % 16}, so the digit is '${digit}'.` })
    value = Math.floor(value / 16)
    snap({ phase: 'shift', value, digit, activeLine: 8,
      why: `Dividing by 16 drops those four bits, leaving ${value}. ${value > 0 ? 'The value is still positive, so the loop repeats.' : 'The value is now 0, so the loop stops here and no more digits are taken.'}`,
      compare: { left: { label: 'Working value', value }, right: { label: 'Zero', value: 0 }, op: value > 0 ? '>' : '<=', verdict: value > 0 ? 'Keep taking nibbles.' : 'Loop exits.' }, message: `Divide by 16: the working value is now ${value}.` })
  }

  const result = out.reverse().join('')
  snap({ phase: 'done', value: 0, digit: null, activeLine: 9,
    why: `The loop stops here because the working value is 0. The collected digits were reversed to read most significant first, giving "${result}".`, message: `Done: "${result}".` })
  return { input: num, result, frames }
}

export const code = [
  'FUNCTION toHex(num)',
  '  IF num = 0 THEN RETURN "0"',
  '  IF num < 0 THEN num ← num + 2^32',
  '  digits ← "0123456789abcdef"',
  '  out ← empty list',
  '  WHILE num > 0 DO',
  '    APPEND digits[num MOD 16] TO out',
  '    num ← num DIV 16',
  '  RETURN out reversed, joined',
]

export const python = `def to_hex(num):
    if num == 0:
        return "0"
    if num < 0:
        num += 1 << 32
    digits = "0123456789abcdef"
    out = []
    while num > 0:
        out.append(digits[num & 15])
        num >>= 4
    return "".join(reversed(out))`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11 }
