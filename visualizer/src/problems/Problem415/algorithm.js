// Add two decimal strings from the least significant digit, carrying into the next column.
export const phases = [
  { id: 'init', label: 'Start', description: 'Point at the last digit of each number, with carry 0 and nothing written yet.' },
  { id: 'check', label: 'Check columns', description: 'Continue while either number still has digits or a carry remains.' },
  { id: 'read', label: 'Read digits', description: 'Read the digit in each number at this column, or 0 when that number is exhausted.' },
  { id: 'add', label: 'Add column', description: 'Add the two digits and the incoming carry.' },
  { id: 'write', label: 'Write digit', description: 'Write the ones digit of the column sum to the left of the answer.' },
  { id: 'carry', label: 'Carry', description: 'The tens digit of the column sum becomes the carry into the next column.' },
  { id: 'advance', label: 'Move left', description: 'Move both pointers one digit toward the most significant end.' },
  { id: 'done', label: 'Complete', description: 'Return the written digits as the sum.' },
]

// Official constraints: 1 <= length <= 10^4 for each string, digits only, and no leading zeros except the single digit 0.
export function parseInput(text) {
  let pair
  try {
    pair = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of two digit strings, for example ["11","123"].')
  }
  if (!Array.isArray(pair) || pair.length !== 2 || pair.some(value => typeof value !== 'string')) {
    throw new Error('Input must be a JSON array of two digit strings, for example ["11","123"].')
  }
  for (const value of pair) {
    if (value.length < 1 || value.length > 10000) throw new Error('Each number must have between 1 and 10000 digits.')
    if (!/^\d+$/.test(value)) throw new Error('Each number may contain only the digits 0 to 9.')
    if (value.length > 1 && value[0] === '0') throw new Error('Numbers may not have leading zeros.')
  }
  return pair
}

// Unrestricted solver (used by the tests as the reference behaviour of the algorithm).
export function solve(num1, num2) {
  let i = num1.length - 1
  let j = num2.length - 1
  let carry = 0
  const digits = []
  while (i >= 0 || j >= 0 || carry > 0) {
    const a = i >= 0 ? Number(num1[i]) : 0
    const b = j >= 0 ? Number(num2[j]) : 0
    const total = a + b + carry
    digits.push(String(total % 10))
    carry = Math.floor(total / 10)
    i--
    j--
  }
  return digits.reverse().join('')
}

// Visual limit (not a solver limit): each frame stores the answer written so far.
export const VISUAL_DIGIT_LIMIT = 80

export function buildTrace(parsed) {
  const [num1, num2] = parsed
  if (num1.length > VISUAL_DIGIT_LIMIT || num2.length > VISUAL_DIGIT_LIMIT) {
    throw new Error(`Visual trace limit: this view traces numbers of up to ${VISUAL_DIGIT_LIMIT} digits.`)
  }
  const frames = []
  let i = num1.length - 1
  let j = num2.length - 1
  let carry = 0
  let written = ''
  let a = null
  let b = null
  let total = null
  let digit = null
  const push = (fields) => frames.push({ i, j, carry, written, a, b, total, digit, ...fields })

  push({ phase: 'init', activeLine: 2, why: `We add one column at a time from the right and repeat until both numbers and the carry are used up. Addition starts at the ones column, so the pointers start at i=${i} and j=${j}.`, message: `Add "${num1}" and "${num2}" from the right.` })

  while (i >= 0 || j >= 0 || carry > 0) {
    push({ phase: 'check', activeLine: 3, why: `A column still needs work while a digit remains in either number or a carry is waiting. Here i=${i}, j=${j}, carry=${carry}.`, message: `Column pointers i=${i}, j=${j}, carry=${carry}: keep going.` })
    a = i >= 0 ? Number(num1[i]) : 0
    push({ phase: 'read', activeLine: 4, why: i >= 0 ? `Read the digit of num1 at position ${i}. Columns past the start of num1 count as 0.` : 'num1 has no digits left, so the column uses 0 for it.', message: i >= 0 ? `num1[${i}] = ${a}.` : 'num1 is exhausted, so its digit is 0.' })
    b = j >= 0 ? Number(num2[j]) : 0
    push({ phase: 'read', activeLine: 5, why: j >= 0 ? `Read the digit of num2 at position ${j} in the same column.` : 'num2 has no digits left, so the column uses 0 for it.', message: j >= 0 ? `num2[${j}] = ${b}.` : 'num2 is exhausted, so its digit is 0.' })
    total = a + b + carry
    push({ phase: 'add', activeLine: 6, why: `Add the two digits and the incoming carry: ${a} + ${b} + ${carry} = ${total}.`, message: `${a} + ${b} + carry ${carry} = ${total}.` })
    digit = String(total % 10)
    written = digit + written
    push({ phase: 'write', activeLine: 7, why: `The ones digit of ${total} is ${digit}, which is the digit this column keeps. It goes to the left of the answer.`, message: `Write ${digit}. The answer so far is "${written}".` })
    carry = Math.floor(total / 10)
    push({ phase: 'carry', activeLine: 8,
      why: `Compare the column sum ${total} with 10. A sum of 10 or more leaves a carry of ${carry} for the next column to the left.`,
      compare: { left: { label: 'Column sum', value: total }, right: { label: 'Base', value: 10 }, op: total >= 10 ? '>=' : '<', verdict: total >= 10 ? `Carry ${carry} moves left.` : 'No carry this column.' },
      message: `New carry ${carry}.` })
    push({ phase: 'advance', activeLine: 9, why: 'Both pointers step one column left, toward the more significant digits.', message: 'Move both pointers one column left.' })
    i--
    j--
  }

  push({ phase: 'done', activeLine: 10, why: `The loop stops because both numbers are used up and no carry remains. The written digits form the answer.`, message: `Done. The sum is "${written}".` })
  return { input: parsed, result: written, frames }
}

export const code = [
  'FUNCTION addStrings(num1, num2)',
  '  i ← last index of num1; j ← last index of num2; carry ← 0; written ← empty',
  '  WHILE i ≥ 0 OR j ≥ 0 OR carry > 0',
  '    a ← digit of num1 at i, or 0 if i < 0',
  '    b ← digit of num2 at j, or 0 if j < 0',
  '    total ← a + b + carry',
  '    PREPEND total MOD 10 TO written',
  '    carry ← total DIV 10',
  '    i ← i - 1; j ← j - 1',
  '  RETURN written',
]

export const python = `def add_strings(num1, num2):
    i, j = len(num1) - 1, len(num2) - 1
    carry = 0
    digits = []
    while i >= 0 or j >= 0 or carry > 0:
        a = int(num1[i]) if i >= 0 else 0
        b = int(num2[j]) if j >= 0 else 0
        total = a + b + carry
        digits.append(str(total % 10))
        carry = total // 10
        i -= 1
        j -= 1
    return ''.join(reversed(digits))`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 13 }
