// Proper divisors come in pairs (i, num / i) for i up to sqrt(num). Count 1 once (for num > 1),
// count each pair once, and never count the number itself or a square root twice.

export const phases = [
  { id: 'guard', label: 'Small input', description: 'One has no proper divisors, so it is not perfect.' },
  { id: 'start', label: 'Start sum', description: 'Every number above one has the proper divisor 1.' },
  { id: 'scan', label: 'Scan i', description: 'Test whether i divides num, for i from 2 while i·i ≤ num.' },
  { id: 'divisor', label: 'Divisor found', description: 'i divides num, so i is a proper divisor and joins the sum.' },
  { id: 'pair', label: 'Paired divisor', description: 'num / i is the partner divisor. Add it unless it equals i.' },
  { id: 'decide', label: 'Compare', description: 'The sum of proper divisors is compared with num.' },
  { id: 'done', label: 'Complete', description: 'The verdict is ready.' },
]

// Official constraint: 1 <= num <= 10^8.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (!/^\d+$/.test(source)) throw new Error('Enter a positive whole number, e.g. 28.')
  const num = Number(source)
  if (num < 1 || num > 1e8) throw new Error('Official constraint: 1 <= num <= 10^8.')
  return num
}

export function buildTrace(num) {
  const frames = []
  const divisors = []
  let total = 0
  const snap = fields => frames.push({ num, i: null, j: null, total, divisors: [...divisors], isPerfect: null, ...fields })

  if (num < 2) {
    snap({ phase: 'guard', activeLine: 2, message: `${num} has no proper divisors, so the sum is 0 and it is not perfect.` })
    snap({ phase: 'done', activeLine: 11, isPerfect: false, message: `Done. ${num} is not a perfect number.` })
    return { input: num, result: false, frames }
  }

  total = 1
  divisors.push(1)
  snap({ phase: 'start', activeLine: 3, message: `Start with 1, which divides every number above one. Sum = ${total}.` })

  let i = 2
  snap({ phase: 'start', activeLine: 4, i, message: `i = 2. Scan while i × i ≤ ${num}.` })
  while (i * i <= num) {
    snap({ phase: 'scan', activeLine: 6, i, message: `Does ${i} divide ${num}?` })
    if (num % i === 0) {
      total += i
      divisors.push(i)
      snap({ phase: 'divisor', activeLine: 7, i, message: `${i} divides ${num}. Add ${i}: sum = ${total}.` })
      const j = num / i
      if (j !== i) {
        total += j
        divisors.push(j)
        snap({ phase: 'pair', activeLine: 9, i, j, message: `Partner ${j} = ${num} / ${i} is different from ${i}, so add it: sum = ${total}.` })
      } else {
        snap({ phase: 'pair', activeLine: 9, i, j, message: `Partner ${j} equals ${i} (square root), so it is counted once only.` })
      }
    }
    i += 1
    snap({ phase: 'scan', activeLine: 10, i, message: `Next i = ${i}.` })
  }

  const isPerfect = total === num
  snap({ phase: 'decide', activeLine: 11, i, isPerfect,
    message: `Scan finished. Sum of proper divisors = ${total}, compared with ${num}.` })
  snap({ phase: 'done', activeLine: 11, i, isPerfect,
    message: `Done. ${num} ${isPerfect ? 'is a perfect number' : 'is not a perfect number'}.` })
  return { input: num, result: isPerfect, frames }
}

export const code = [
  'FUNCTION checkPerfectNumber(num)',
  '  IF num < 2 THEN RETURN false',
  '  total ← 1',
  '  i ← 2',
  '  WHILE i × i ≤ num',
  '    IF num mod i = 0 THEN',
  '      total ← total + i',
  '      j ← num div i',
  '      IF j ≠ i THEN total ← total + j',
  '    i ← i + 1',
  '  RETURN total = num',
]

export const python = `def check_perfect_number(num):
    if num < 2:
        return False
    total = 1
    i = 2
    while i * i <= num:
        if num % i == 0:
            total += i
            j = num // i
            if j != i:
                total += j
        i += 1
    return total == num`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 12, 11: 13 }
