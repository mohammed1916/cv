// Repeated division by 7: each remainder is the next digit, read from the least significant end.
// Negative input is converted from its absolute value and the sign is added at the end.

export const phases = [
  { id: 'check_zero', label: 'Check zero', description: 'Zero is its own base-7 representation, so return "0" immediately.' },
  { id: 'start', label: 'Start', description: 'Record the sign and work with the absolute value.' },
  { id: 'extract', label: 'Extract digit', description: 'The remainder of value divided by 7 is the next digit; prepend it.' },
  { id: 'divide', label: 'Divide', description: 'Divide the value by 7 (drop the remainder) and repeat while it is positive.' },
  { id: 'negate', label: 'Apply sign', description: 'Put a minus sign in front when the input was negative.' },
  { id: 'done', label: 'Complete', description: 'The digits collected so far form the answer.' },
]

// Official constraint: -10^7 <= num <= 10^7.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (!/^-?\d+$/.test(source)) throw new Error('Enter a whole number, e.g. -782.')
  const num = Number(source)
  if (Math.abs(num) > 1e7) throw new Error('Official constraint: -10^7 <= num <= 10^7.')
  return num
}

export function buildTrace(num) {
  const frames = []
  const snap = fields => frames.push({ num, negative: num < 0, value: null, remainder: null, iteration: 0, digits: '', result: null, ...fields })

  if (num === 0) {
    snap({ phase: 'check_zero', activeLine: 2, value: 0, digits: '0', why: 'Zero has the same base-7 form in every base, so we can answer "0" without any division. The loop below would never run for zero.', message: 'num = 0, so the answer is "0".' })
    snap({ phase: 'done', activeLine: 10, value: 0, digits: '0', result: '0', why: 'The loop stops here because there was nothing to divide. The answer is "0".', message: 'Done. Result: "0".' })
    return { input: num, result: '0', frames }
  }

  let value = Math.abs(num)
  let digits = ''
  snap({ phase: 'start', activeLine: 4, value, why: `We record the sign of ${num} and then work with its absolute value ${value}, because the digits of a negative number are the digits of its magnitude.`, message: `num = ${num}, negative = ${num < 0}. Work with |num| = ${value}.` })

  let iteration = 0
  while (value > 0) {
    const remainder = value % 7
    iteration += 1
    digits = `${remainder}${digits}`
    snap({ phase: 'extract', activeLine: 7, value, remainder, iteration, digits,
      why: `Dividing by 7 leaves remainder ${remainder}. That is the lowest base-7 digit, so it goes at the front of the digits found so far.`,
      message: `${value} mod 7 = ${remainder}. Prepend it: digits = "${digits}".` })
    value = Math.floor(value / 7)
    snap({ phase: 'divide', activeLine: 8, value, remainder, iteration, digits,
      why: value === 0 ? `The loop stops here because ${value} is no longer positive. Every base-7 digit has been collected.` : `We drop the remainder by dividing by 7, leaving ${value}. The next digit is the remainder of ${value} by 7.`,
      message: value === 0 ? `${value} is zero, so the loop ends.` : `Divide by 7: value = ${value}.` })
  }

  if (num < 0) {
    digits = `-${digits}`
    snap({ phase: 'negate', activeLine: 9, value: 0, iteration, digits, why: `The input was negative, so the sign is added to the front of the digits. The magnitude's digits stay the same.`, message: `Negative input: prepend "-" to get "${digits}".` })
  }

  snap({ phase: 'done', activeLine: 10, value: 0, iteration, digits, result: digits, why: `The loop stops here because the value reached zero. The collected digits "${digits}" are the base-7 form.`, message: `Done. Result: "${digits}".` })
  return { input: num, result: digits, frames }
}

export const code = [
  'FUNCTION convertToBase7(num)',
  '  IF num = 0 THEN RETURN "0"',
  '  negative ← num < 0',
  '  value ← |num|',
  '  digits ← ""',
  '  WHILE value > 0',
  '    digits ← (value mod 7) PREPENDED TO digits',
  '    value ← value div 7',
  '  IF negative THEN digits ← "-" PREPENDED TO digits',
  '  RETURN digits',
]

export const python = `def convert_to_base7(num):
    if num == 0:
        return "0"
    negative = num < 0
    value = abs(num)
    digits = ""
    while value > 0:
        digits = str(value % 7) + digits
        value //= 7
    if negative:
        digits = "-" + digits
    return digits`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 12 }
