// Count the digit 1 position by position. For a place value p, split n into the
// digits above it (high), the digit at it (cur) and the digits below it (low).
// The number of 1s contributed at that place depends only on cur.

export const phases = [
  { id: 'early', label: 'Return zero', description: 'n is 0, so no number from 1 to n contains a 1.' },
  { id: 'init', label: 'Start', description: 'Start with total = 0 and the ones place, p = 1.' },
  { id: 'position', label: 'Split at p', description: 'Split n into high digits, the current digit, and low digits around place p.' },
  { id: 'zero', label: 'Digit is 0', description: 'The current digit is 0, so only complete blocks of high × p ones are counted.' },
  { id: 'one', label: 'Digit is 1', description: 'The current digit is 1, so add the complete blocks plus the low digits plus one.' },
  { id: 'above', label: 'Digit above 1', description: 'The current digit is above 1, so every block of p ones in the high part is complete.' },
  { id: 'shift', label: 'Next place', description: 'Move to the next place value by multiplying p by 10.' },
  { id: 'done', label: 'Complete', description: 'Return the total number of digit ones.' },
]

// Authored input format: one non-negative integer. The upper bound is a parse-time check
// taken from the problem's usual constraints; it is not verified against the statement archive.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (!/^\d+$/.test(source)) throw new Error('Enter a single non-negative integer, for example 13.')
  const n = Number(source)
  if (n > 1000000000) throw new Error('Use an integer no larger than 1000000000.')
  return n
}

export function buildTrace(n) {
  const frames = []
  let total = 0
  let p = 1
  const contributions = []
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, n, p, high: null, cur: null, low: null, total,
    contribution: null, contributions: [...contributions], ...extra,
  })

  if (n <= 0) {
    push('early', 2, `n = ${n} has no positive numbers below it, so the count is 0.`, {
      why: `n is ${n}, which is not positive, so there is nothing to count. The function returns 0 right away.`,
      compare: { left: { label: 'n', value: n }, right: { label: 'Zero', value: 0 }, op: '<=', verdict: 'Not positive, so the count is 0.' },
    })
    return { input: n, result: 0, frames }
  }
  push('init', 3, `Start with total = 0 at place p = 1 for n = ${n}.`, {
    why: `We do this step and repeat it until the place value p passes n = ${n}. Start with total = 0 and the ones place, p = 1.`,
  })
  while (p <= n) {
    const high = Math.floor(n / (p * 10))
    const cur = Math.floor(n / p) % 10
    const low = n % p
    push('position', 5, `Place ${p}: high = ${high}, current digit = ${cur}, low = ${low}.`, {
      p, high, cur, low,
      why: `At place ${p}, the digits of ${n} split into high = ${high} (digits above), current = ${cur} (this digit) and low = ${low} (digits below). Only the current digit decides how many 1s this place adds.`,
      compare: { left: { label: 'Current digit', value: cur }, right: { label: 'Compared with', value: 1 }, op: cur === 1 ? '=' : cur > 1 ? '>' : '<', verdict: cur === 1 ? 'Equal to 1, so the low part also counts.' : cur > 1 ? 'Above 1, so the full block is counted.' : 'Below 1, so only complete blocks are counted.' },
    })
    let contribution
    if (cur === 0) {
      contribution = high * p
      total += contribution
      push('zero', 6, `Digit 0: add high × p = ${contribution}.`, {
        p, high, cur, low, contribution,
        why: `The digit is 0, so the number ${high} × ${p} = ${contribution} is the count of complete blocks. Each block gives ${p} ones here, and the low part adds none.`,
      })
    } else if (cur === 1) {
      contribution = high * p + low + 1
      total += contribution
      push('one', 7, `Digit 1: add high × p + low + 1 = ${contribution}.`, {
        p, high, cur, low, contribution,
        why: `The digit is 1, so the complete blocks give ${high * p} and the partial block gives low + 1 = ${low + 1}. Together they add ${contribution}.`,
      })
    } else {
      contribution = (high + 1) * p
      total += contribution
      push('above', 8, `Digit ${cur} is above 1: add (high + 1) × p = ${contribution}.`, {
        p, high, cur, low, contribution,
        why: `The digit is ${cur}, above 1, so every block of ${p} ones in the high part is complete, plus one more full block. That gives (${high} + 1) × ${p} = ${contribution}.`,
      })
    }
    contributions.push({ p, contribution })
    p *= 10
    const stillInside = p <= n
    push('shift', 9, `Move to place ${p}.`, {
      p: p / 10, high: null, cur: null, low: null, contribution,
      why: `Place ${p / 10} is counted, so the next place is ${p}. The loop repeats only while ${p} is at most ${n}.`,
      compare: { left: { label: 'Next place p', value: p }, right: { label: 'n', value: n }, op: stillInside ? '<=' : '>', verdict: stillInside ? 'Still at most n, so the loop runs again.' : 'Larger than n, so the loop stops.' },
    })
  }
  push('done', 10, `Done: ${total} digit ones appear in 1 through ${n}.`, {
    why: `The loop stops here because the place value p = ${p} is larger than n = ${n}, so no place is left to count. The total ${total} is the answer.`,
    compare: { left: { label: 'Place p', value: p }, right: { label: 'n', value: n }, op: '>', verdict: 'Larger than n, so the loop is finished.' },
  })
  return { input: n, result: total, frames }
}

export const code = [
  'FUNCTION countDigitOne(n)',
  '  IF n ≤ 0 THEN RETURN 0',
  '  total ← 0, p ← 1',
  '  WHILE p ≤ n',
  '    high ← n DIV (p × 10), cur ← (n DIV p) MOD 10, low ← n MOD p',
  '    IF cur = 0 THEN total ← total + high × p',
  '    ELSE IF cur = 1 THEN total ← total + high × p + low + 1',
  '    ELSE total ← total + (high + 1) × p',
  '    p ← p × 10',
  '  RETURN total',
]

export const python = `def count_digit_one(n):
    if n <= 0:
        return 0
    total = 0
    p = 1
    while p <= n:
        high = n // (p * 10)
        cur = (n // p) % 10
        low = n % p
        if cur == 0:
            total += high * p
        elif cur == 1:
            total += high * p + low + 1
        else:
            total += (high + 1) * p
        p *= 10
    return total`

// Pseudocode line -> Python line, for every line a frame can highlight.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 10, 7: 12, 8: 14, 9: 16, 10: 17 }
