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
    snap({ phase: 'guard', activeLine: 2, why: `We do this step and repeat it until i × i passes ${num}. Here num is below 2, so there is nothing to scan: a perfect number needs proper divisors, and 1 has none.`, compare: { left: { label: 'num', value: num }, right: { label: 'lower limit', value: 2 }, op: '<', verdict: 'Too small to have proper divisors, so the loop is skipped.' }, message: `${num} has no proper divisors, so the sum is 0 and it is not perfect.` })
    snap({ phase: 'done', activeLine: 11, isPerfect: false, why: 'The function returns here, before any scan, because the input is below 2.', message: `Done. ${num} is not a perfect number.` })
    return { input: num, result: false, frames }
  }

  total = 1
  divisors.push(1)
  snap({ phase: 'start', activeLine: 3, why: `Every number above one has the proper divisor 1, so the running sum starts at 1 before any scanning.`, message: `Start with 1, which divides every number above one. Sum = ${total}.` })

  let i = 2
  snap({ phase: 'start', activeLine: 4, i, why: `Set i to 2, the first candidate above 1. Any divisor past √${num} pairs with one below it, so the scan only needs i × i ≤ ${num}.`, message: `i = 2. Scan while i × i ≤ ${num}.` })
  while (i * i <= num) {
    snap({ phase: 'scan', activeLine: 6, i, why: `The loop condition i × i ≤ ${num} still holds, so we test i = ${i}. If ${num} leaves no remainder, ${i} is a proper divisor.`, compare: { left: { label: `${num} mod ${i}`, value: num % i }, right: { label: 'zero', value: 0 }, op: '=', verdict: num % i === 0 ? `No remainder, so ${i} divides ${num}.` : `A remainder is left, so ${i} is not a divisor.` }, message: `Does ${i} divide ${num}?` })
    if (num % i === 0) {
      total += i
      divisors.push(i)
      snap({ phase: 'divisor', activeLine: 7, i, why: `${i} divides ${num} with no remainder, so ${i} is a proper divisor and goes into the sum. Its partner ${num} / ${i} is checked next.`, message: `${i} divides ${num}. Add ${i}: sum = ${total}.` })
      const j = num / i
      if (j !== i) {
        total += j
        divisors.push(j)
        snap({ phase: 'pair', activeLine: 9, i, j, why: `The partner ${j} is ${num} / ${i}. It differs from ${i}, so it is a second, distinct proper divisor and must be added too.`, compare: { left: { label: 'partner j', value: j }, right: { label: 'i', value: i }, op: '≠', verdict: 'Different, so the partner is added.' }, message: `Partner ${j} = ${num} / ${i} is different from ${i}, so add it: sum = ${total}.` })
      } else {
        snap({ phase: 'pair', activeLine: 9, i, j, why: `The partner ${j} equals ${i}, the square root of ${num}. It is the same divisor, so counting it again would double count it.`, compare: { left: { label: 'partner j', value: j }, right: { label: 'i', value: i }, op: '=', verdict: 'Equal, so it is skipped and counted once.' }, message: `Partner ${j} equals ${i} (square root), so it is counted once only.` })
      }
    }
    i += 1
    snap({ phase: 'scan', activeLine: 10, i, why: `Step i up to ${i}. The loop repeats while i × i ≤ ${num}; once i × i passes ${num}, the loop stops and no more pairs exist.`, compare: { left: { label: 'i × i', value: i * i }, right: { label: 'num', value: num }, op: i * i <= num ? '<=' : '>', verdict: i * i <= num ? 'Still within the limit, so the loop continues.' : 'Past the limit, so the loop stops.' }, message: `Next i = ${i}.` })
  }

  const isPerfect = total === num
  snap({ phase: 'decide', activeLine: 11, i, isPerfect, why: `The loop stops here because i × i = ${i * i} is greater than ${num}. Every divisor pair has been found, so the sum ${total} can be compared with ${num}.`, compare: { left: { label: 'sum of proper divisors', value: total }, right: { label: 'num', value: num }, op: total === num ? '=' : '≠', verdict: isPerfect ? 'They match, so it is perfect.' : 'They differ, so it is not perfect.' },
    message: `Scan finished. Sum of proper divisors = ${total}, compared with ${num}.` })
  snap({ phase: 'done', activeLine: 11, i, isPerfect, why: `Return the verdict from that comparison: ${isPerfect ? 'true' : 'false'}.`,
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
