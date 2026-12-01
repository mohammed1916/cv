// Numbers with d digits form a block of 9·10^(d-1) numbers and 9·10^(d-1)·d digits.
// Skip whole blocks until n falls inside one, then index into the number that holds it.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with the requested position n.' },
  { id: 'init_vars', label: 'Block of 1-digit numbers', description: 'Start with length 1, count 9 numbers, and start 1.' },
  { id: 'check_range', label: 'Check block', description: 'If n is larger than the block digit total, skip the whole block.' },
  { id: 'range_update', label: 'Skip block', description: 'Remove the block digits from n and move to the next digit length.' },
  { id: 'find_number', label: 'Locate number', description: 'Inside the block, the target digit belongs to one number.' },
  { id: 'calculate', label: 'Locate digit', description: 'The offset inside that number gives the digit position.' },
  { id: 'extract_digit', label: 'Read digit', description: 'Read the digit at that position of the number.' },
  { id: 'done', label: 'Return', description: 'Return the digit.' },
]

// Official constraints: 1 <= n <= 2^31 - 1.
export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('n must be a whole number written in digits.')
  const n = Number(digits)
  if (n < 1 || n > 2 ** 31 - 1) throw new Error('n must be between 1 and 2^31 - 1.')
  return n
}

export function buildTrace(n) {
  const frames = []
  let remaining = n
  let length = 1
  let count = 9
  let start = 1
  let skipped = 0
  const push = fields => frames.push({
    n: remaining, length, count, start, skipped,
    num: null, index: null, digit: null, rangeEnd: start + count - 1,
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: `We do this step and repeat it, skipping whole blocks of numbers, until position ${n} falls inside one block. Here the target position is ${n}.`, compare: null, message: `Find digit number ${n} of 123456789101112…` })
  push({ phase: 'init_vars', activeLine: 4, why: `Start with 1-digit numbers: there are ${count} of them, each using 1 digit, so this block holds ${count} digits. The first number is ${start}.`, compare: null, message: `length = 1, count = 9, start = 1. Position ${remaining} is inside the 1-digit block only if it fits.` })
  while (remaining > length * count) {
    push({ phase: 'check_range', activeLine: 5,
      why: `The ${length}-digit block holds ${length * count} digits. Position ${remaining} is past all of them, so the whole block is skipped.`,
      compare: { left: { label: 'Position n', value: remaining }, right: { label: 'Block digits', value: length * count }, op: '>', verdict: 'Larger, so the whole block comes before n.' },
      message: `${remaining} > ${length} × ${count} = ${length * count}: the whole ${length}-digit block is before n, so skip it.` })
    const blockDigits = length * count
    remaining -= blockDigits
    skipped += blockDigits
    length += 1
    count *= 10
    start *= 10
    push({ phase: 'range_update', activeLine: 7,
      why: `Removing ${blockDigits} digits leaves position ${remaining} inside the rest of the sequence. The next block uses ${length}-digit numbers starting at ${start}.`,
      compare: null,
      message: `Remove ${blockDigits} digits: n is now ${remaining}; next blocks have ${length}-digit numbers starting at ${start}.` })
  }
  push({ phase: 'check_range', activeLine: 5,
    why: `The loop stops here because position ${remaining} is no larger than the ${length}-digit block's ${length * count} digits, so the target lies in this block.`,
    compare: { left: { label: 'Position n', value: remaining }, right: { label: 'Block digits', value: length * count }, op: '≤', verdict: 'Not larger, so the target is in this block.' },
    message: `${remaining} ≤ ${length} × ${count} = ${length * count}: the target lies in this ${length}-digit block.` })

  const num = start + Math.floor((remaining - 1) / length)
  push({ phase: 'find_number', activeLine: 8, num,
    why: `Each ${length}-digit number takes ${length} positions, so the number is ${start} plus the count of whole numbers before position ${remaining}: ${num}.`,
    compare: null, message: `num = ${start} + ⌊(${remaining} − 1) / ${length}⌋ = ${num}.` })
  const index = (remaining - 1) % length
  push({ phase: 'calculate', activeLine: 9, num, index,
    why: `Inside ${num}, position ${remaining} sits at offset ${index} from the left, counting from 0.`,
    compare: null, message: `index = (${remaining} − 1) mod ${length} = ${index}.` })
  const digit = Number(String(num)[index])
  push({ phase: 'extract_digit', activeLine: 10, num, index, digit,
    why: `Reading character ${index} of "${num}" gives the digit ${digit}.`,
    compare: null, message: `Digit ${index} of ${num} is ${digit}.` })
  push({ phase: 'done', activeLine: 10, num, index, digit,
    why: `The loop has already stopped, so this step only returns the digit found: ${digit}.`,
    compare: null, message: `Return ${digit}.` })
  return { input: n, result: digit, frames }
}

export const code = [
  'FUNCTION findNthDigit(n)',
  '  length ← 1',
  '  count ← 9',
  '  start ← 1',
  '  WHILE n > length × count DO',
  '    n ← n − length × count',
  '    length ← length + 1; count ← count × 10; start ← start × 10',
  '  num ← start + floor((n − 1) / length)',
  '  index ← (n − 1) mod length',
  '  RETURN the digit at position index of num',
]

export const python = `def find_nth_digit(n):
    length = 1
    count = 9
    start = 1
    while n > length * count:
        n -= length * count
        length += 1
        count *= 10
        start *= 10
    num = start + (n - 1) // length
    index = (n - 1) % length
    return int(str(num)[index])`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 10, 9: 11, 10: 12 }
