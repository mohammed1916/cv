// Walk from the last digit toward the front. A digit below 9 absorbs the carry and
// ends the walk; a 9 becomes 0 and passes the carry left. All nines need a new leading 1.
export const phases = [
  { id: 'init', label: 'Start', description: 'Copy the digits; the carry starts at the last position (the +1).' },
  { id: 'loop', label: 'Scan', description: 'Look at the digit at index i, moving from the least significant end.' },
  { id: 'append', label: 'Absorb', description: 'A digit below 9 takes the +1 and the number is finished.' },
  { id: 'carry', label: 'Carry', description: 'A 9 becomes 0 and the carry moves one position left.' },
  { id: 'done', label: 'Result', description: 'Return the digits. Only an all-nines input needs the extra leading 1.' },
]

// Official constraints: 1 <= digits.length <= 100, 0 <= digits[i] <= 9, and no leading zero
// unless the whole number is 0.
export function parseInput(text) {
  let digits
  try {
    digits = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the digits as a JSON array, for example [1,2,3].')
  }
  if (!Array.isArray(digits)) throw new Error('The input must be an array of digits.')
  if (digits.length < 1 || digits.length > 100) throw new Error('The array must have between 1 and 100 digits.')
  if (!digits.every(d => Number.isInteger(d) && d >= 0 && d <= 9)) throw new Error('Every entry must be an integer from 0 to 9.')
  if (digits.length > 1 && digits[0] === 0) throw new Error('The number must not have a leading zero.')
  return digits
}

export function buildTrace(digits) {
  const frames = []
  const arr = [...digits]
  const push = fields => frames.push({ arr: [...arr], i: -1, carry: false, done: false, result: null, compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'The +1 starts at the last digit, so the addition begins there.', message: `Start: [${arr.join(', ')}] + 1. The carry begins at the last digit.` })

  for (let i = arr.length - 1; i >= 0; i--) {
    push({ phase: 'loop', activeLine: 3, i, why: 'Each digit is checked from the right, where the carry starts.',
      message: `i = ${i}: digit ${arr[i]}.` })
    if (arr[i] < 9) {
      const before = arr[i]
      arr[i] += 1
      push({ phase: 'loop', activeLine: 4, i, why: 'A digit below 9 can take the carry without overflowing.',
        compare: { left: { label: `Digit ${i}`, value: before }, right: { label: 'Limit', value: 9 }, op: '<', verdict: 'It has room, so it absorbs the carry.' },
        message: `${before} is below 9, so it can absorb the carry.` })
      push({ phase: 'append', activeLine: 5, i, why: 'Adding one to this digit finishes the whole addition.',
        message: `Increment: digit ${i} becomes ${arr[i]}.` })
      push({ phase: 'done', activeLine: 6, i, done: true, result: [...arr], why: 'The digits now hold the answer, so the array is returned.',
        message: `Return [${arr.join(', ')}].` })
      return { input: digits, result: [...arr], frames }
    }
    push({ phase: 'loop', activeLine: 4, i, why: 'A 9 plus the carry gives 10, so it must reset and pass the carry on.',
      compare: { left: { label: `Digit ${i}`, value: arr[i] }, right: { label: 'Limit', value: 9 }, op: '<', verdict: 'It is 9, so the carry moves left.' },
      message: `${arr[i]} is 9, so the carry continues left.` })
    arr[i] = 0
    push({ phase: 'carry', activeLine: 7, i, carry: true, why: 'Writing 0 here keeps the digit within one place, and the carry moves on.',
      message: `Digit ${i} becomes 0 and passes the carry left.` })
  }

  const result = [1, ...arr]
  push({ phase: 'append', activeLine: 8, i: -1, carry: false, arr: [...result], why: 'Every digit was 9, so the answer needs one more leading digit.',
    message: `Every digit was 9, so prepend 1: [${result.join(', ')}].` })
  push({ phase: 'done', activeLine: 8, i: -1, carry: false, arr: [...result], done: true, result: [...result], why: 'The answer has the new leading 1, so it is returned.',
    message: `Return [${result.join(', ')}].` })
  return { input: digits, result, frames }
}

export const code = [
  'FUNCTION plusOne(digits)',
  '  result ← copy of digits',
  '  FOR i FROM last index DOWN TO 0',
  '    IF result[i] < 9 THEN',
  '      result[i] ← result[i] + 1',
  '      RETURN result',
  '    result[i] ← 0',
  '  RETURN [1] followed by result',
]

export const python = `def plus_one(digits):
    result = list(digits)
    for i in range(len(result) - 1, -1, -1):
        if result[i] < 9:
            result[i] += 1
            return result
        result[i] = 0
    return [1] + result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
