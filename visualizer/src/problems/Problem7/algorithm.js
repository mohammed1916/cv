// Reverse Integer: pop the last digit of x, push it onto res, and check the signed 32-bit
// bounds before every push so the intermediate value never overflows.
export const INT_MIN = -(2 ** 31)
export const INT_MAX = 2 ** 31 - 1

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the signed 32-bit bounds and res = 0.' },
  { id: 'loop', label: 'Loop test', description: 'Keep going while x is not zero.' },
  { id: 'pop', label: 'Pop digit', description: 'Take the last digit of x, keeping x\'s sign, and remove it from x.' },
  { id: 'check_max', label: 'Upper check', description: 'Would res × 10 + digit exceed the largest 32-bit value?' },
  { id: 'check_min', label: 'Lower check', description: 'Would res × 10 + digit fall below the smallest 32-bit value?' },
  { id: 'push', label: 'Push digit', description: 'The push is safe, so res = res × 10 + digit.' },
  { id: 'done', label: 'Complete', description: 'Return res, or 0 when a bound check fired.' },
]

// Official constraint: x is a 32-bit signed integer. Validation is part of parseInput.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^[+-]?\d+$/.test(trimmed)) throw new Error('Enter a whole number, for example -123.')
  const value = Number(trimmed)
  if (!Number.isSafeInteger(value) || value < INT_MIN || value > INT_MAX) {
    throw new Error(`x must be a 32-bit signed integer, from ${INT_MIN} to ${INT_MAX}.`)
  }
  return value
}

// The real algorithm. Every frame copies its primitive state, so no frame refers to later steps.
export function buildTrace(x) {
  const frames = []
  let cur = x
  let res = 0
  const upperLimit = Math.trunc(INT_MAX / 10)
  const lowerLimit = Math.trunc(INT_MIN / 10)
  const emit = fields => frames.push({ x: cur, res, digit: null, prevRes: null, overflow: false, answer: null, limit: null, ...fields })

  emit({ why: 'The bounds are fixed first, so every later push can be checked against them.', compare: null, phase: 'init', activeLine: 3, message: `Start with res = 0. Bounds are ${INT_MIN} to ${INT_MAX}.` })

  while (cur !== 0) {
    emit({ why: 'The loop stops only when x reaches zero, so x is compared with 0 each time.', compare: { left: { label: 'x', value: cur }, right: { label: 'zero', value: 0 }, op: '≠', verdict: cur !== 0 ? 'Not zero, so another digit is popped.' : 'Zero, so the loop ends.' }, phase: 'loop', activeLine: 4, message: `x = ${cur} is not 0, so keep popping digits.` })

    const digit = (cur % 10) || 0 // JavaScript % keeps the sign of x, like Python's x % -10 for negatives
    cur = Math.trunc(cur / 10)
    emit({ why: 'The last digit comes from the remainder, and x shrinks by one digit.', compare: null, phase: 'pop', activeLine: 6, digit, message: `Pop digit ${digit}. x is now ${cur}.` })

    const overHigh = res > upperLimit || (res === upperLimit && digit > 7)
    emit({ why: 'Before pushing, res must be small enough that res × 10 plus the digit stays within the upper bound.', compare: { left: { label: 'res', value: res }, right: { label: 'upper limit', value: upperLimit }, op: (res > upperLimit ? '>' : res === upperLimit ? '=' : '<'), verdict: overHigh ? 'Would overflow, so return 0.' : 'Safe, so continue.' }, phase: 'check_max', activeLine: 7, digit, limit: upperLimit,
      message: `Upper check: res (${res}) against ${upperLimit} and digit ${digit}. ${overHigh ? 'Would overflow.' : 'Safe.'}` })
    if (overHigh) {
      emit({ why: 'The upper bound would be passed, so the answer is 0.', compare: null, phase: 'done', activeLine: 7, digit, overflow: true, answer: 0, limit: upperLimit,
        message: `Upper bound would be exceeded, so return 0.` })
      return { input: x, result: 0, frames }
    }

    const overLow = res < lowerLimit || (res === lowerLimit && digit < -8)
    emit({ why: 'Before pushing, res must be large enough in magnitude that res × 10 plus the digit stays within the lower bound.', compare: { left: { label: 'res', value: res }, right: { label: 'lower limit', value: lowerLimit }, op: (res > lowerLimit ? '>' : res === lowerLimit ? '=' : '<'), verdict: overLow ? 'Would overflow, so return 0.' : 'Safe, so continue.' }, phase: 'check_min', activeLine: 8, digit, limit: lowerLimit,
      message: `Lower check: res (${res}) against ${lowerLimit} and digit ${digit}. ${overLow ? 'Would overflow.' : 'Safe.'}` })
    if (overLow) {
      emit({ why: 'The lower bound would be passed, so the answer is 0.', compare: null, phase: 'done', activeLine: 8, digit, overflow: true, answer: 0, limit: lowerLimit,
        message: `Lower bound would be exceeded, so return 0.` })
      return { input: x, result: 0, frames }
    }

    const prevRes = res
    res = res * 10 + digit
    emit({ why: 'Both bound checks passed, so appending the digit cannot overflow.', compare: null, phase: 'push', activeLine: 9, digit, prevRes, message: `Push: res = ${prevRes} × 10 + ${digit} = ${res}.` })
  }

  emit({ why: 'All digits are popped, so res is the reversed number.', compare: null, phase: 'done', activeLine: 10, answer: res, message: `Loop finished. Return ${res}.` })
  return { input: x, result: res, frames }
}

export const code = [
  'FUNCTION reverse(x)',
  '  LOWER ← −2^31, UPPER ← 2^31 − 1',
  '  res ← 0',
  '  WHILE x ≠ 0',
  '    digit ← last digit of x, keeping x\'s sign',
  '    x ← x with that digit removed (truncated toward zero)',
  '    IF res > UPPER div 10 OR (res = UPPER div 10 AND digit > 7) THEN RETURN 0',
  '    IF res < LOWER div 10 OR (res = LOWER div 10 AND digit < −8) THEN RETURN 0',
  '    res ← res × 10 + digit',
  '  RETURN res',
]

export const python = `class Solution:
    def reverse(self, x: int) -> int:
        MIN, MAX = -2**31, 2**31 - 1
        res = 0
        while x != 0:
            digit = x % 10 if x > 0 else x % -10
            x = int(x / 10)
            if res > MAX // 10 or (res == MAX // 10 and digit > 7):
                return 0
            if res < int(MIN / 10) or (res == int(MIN / 10) and digit < -8):
                return 0
            res = res * 10 + digit
        return res`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 10, 9: 12, 10: 13 }
