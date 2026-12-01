// Smallest good base (Problem 483). A base k >= 2 is good when n written in base k has only 1 digits.
// The two-digit form always works (n = 1 * (n - 1) + 1), so n - 1 is the fallback.
// Longer all-ones forms are tried from the most digits down, because more digits force a smaller base.
// For a fixed digit count m >= 3, the value 1 + k + ... + k^(m-1) grows with k, so binary search finds k.
// Input: n as a decimal string. The bounds used here (n >= 3, n <= 10^18) are not verified against
// a cached statement: no local raw copy exists. BigInt keeps the arithmetic exact.

export const phases = [
  { id: 'init', label: 'Start', description: 'The fallback n - 1 is always good; search longer all-ones forms first.' },
  { id: 'digits', label: 'Digit count', description: 'Choose a digit count m and set the base range from 2 to n - 1.' },
  { id: 'probe', label: 'Probe base', description: 'Evaluate the all-ones value 1 + k + ... + k^(m-1) for the middle base.' },
  { id: 'lower', label: 'Raise lower bound', description: 'The value is below n, so the base must grow.' },
  { id: 'upper', label: 'Lower upper bound', description: 'The value is above n, so the base must shrink.' },
  { id: 'found', label: 'Found', description: 'The value equals n: this base is the smallest for this digit count.' },
  { id: 'fallback', label: 'Fallback', description: 'No longer all-ones form fits, so the answer is n - 1.' },
]

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter n as a decimal whole number.')
  const n = BigInt(raw)
  if (n < 3n) throw new Error('This visual expects n of at least 3 (bound not verified against the cached statement).')
  if (n > 10n ** 18n) throw new Error('This visual expects n of at most 10^18 (bound not verified against the cached statement).')
  return n.toString()
}

// 1 + k + k^2 + ... + k^(m-1), stopping early once the running total exceeds cap.
function allOnesValue(k, m, cap) {
  let total = 1n
  let power = 1n
  for (let i = 1; i < m; i++) {
    power *= k
    total += power
    if (total > cap) break
  }
  return total
}

function digitsOf(value, base) {
  const out = []
  let rest = value
  while (rest > 0n) {
    out.unshift((rest % base).toString())
    rest /= base
  }
  return out
}

export function buildTrace(nText) {
  const n = BigInt(nText)
  const frames = []
  const push = fields => frames.push({ m: null, lo: null, hi: null, mid: null, total: null, digits: null, verdict: null, result: null, ...fields })
  const str = value => (value === null ? null : value.toString())

  push({ phase: 'init', activeLine: 1, why: `A base k is good when ${n} written in base k has only 1s. The two-digit form 1 × (k) + 1 always works with k = ${n - 1n}, so that is the fallback to beat.`, message: `Find the smallest base k ≥ 2 in which ${n} is written only with 1 digits.` })
  const maxDigits = (n + 1n).toString(2).length - 1

  for (let m = maxDigits; m >= 3; m--) {
    push({ phase: 'digits', activeLine: 2, m, why: `More digits force a smaller base, so the search starts with the largest digit count that can fit. For this count, m = ${m}, the all-ones sum must equal ${n}.`, message: `Try digit count m = ${m}.` })
    let lo = 2n
    let hi = n - 1n
    push({ phase: 'digits', activeLine: 3, m, lo: str(lo), hi: str(hi), why: `The sum 1 + k + … grows with k, so only bases between ${lo} and ${hi} can match. Those are the candidates for this digit count.`, message: `Search bases from ${lo} to ${hi}.` })
    while (lo <= hi) {
      const mid = (lo + hi) / 2n
      push({ phase: 'probe', activeLine: 5, m, lo: str(lo), hi: str(hi), mid: str(mid), why: `The search keeps the candidate range [${lo}, ${hi}]. Its middle is ${mid}, which splits the candidates in half.`, message: `Probe the middle base ${mid}.` })
      const total = allOnesValue(mid, m, n)
      const verdict = total === n ? 'equal' : total < n ? 'less' : 'greater'
      const exceeded = total > n ? ' (partial sum already above n)' : ''
      const op = total === n ? '=' : total < n ? '<' : '>'
      push({ phase: 'probe', activeLine: 6, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict,
        why: `At base ${mid}, the all-ones sum for ${m} digits is ${total}${exceeded}. The comparison with n decides which half of the range can still hold the answer.`,
        compare: { left: { label: `Sum at base ${mid}`, value: str(total) }, right: { label: 'n', value: str(n) }, op, verdict: total === n ? 'Equal, so this base is good.' : total < n ? 'Too small, so the base must grow.' : 'Too large, so the base must shrink.' },
        message: `1 + ${mid} + … = ${total}${exceeded}, compared with ${n}.` })
      if (total === n) {
        push({ phase: 'found', activeLine: 7, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict, result: str(mid),
          why: `The loop stops here because the sum equals n. For ${m} ones the sum only grows with the base, so ${mid} is the only base that matches, and it is the smallest good base found.`,
          message: `${n} is ${mid} written as ${m} ones, so base ${mid} is good.` })
        return { input: n.toString(), result: mid.toString(), frames }
      }
      if (total < n) {
        lo = mid + 1n
        push({ phase: 'lower', activeLine: 8, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict,
          why: `The sum at ${mid} is below n, so every base up to ${mid} is too small. The lower bound moves past it to ${lo}.`,
          message: `Too small: the lower bound becomes ${lo}.` })
      } else {
        hi = mid - 1n
        push({ phase: 'upper', activeLine: 8, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict,
          why: `The sum at ${mid} is above n, so every base from ${mid} upward is too large. The upper bound moves below it to ${hi}.`,
          message: `Too large: the upper bound becomes ${hi}.` })
      }
    }
    push({ phase: 'digits', activeLine: 4, m, why: `The loop stops here because the candidate range is empty: no base gives ${m} ones. The search backtracks and tries one digit fewer.`, message: `No base works with ${m} ones. Try fewer digits.` })
  }

  const fallback = (n - 1n).toString()
  push({ phase: 'fallback', activeLine: 9, result: fallback, why: `No longer all-ones form fits, so the answer is the two-digit form with base ${fallback}. This is the smallest base that works.`, message: `No longer all-ones form fits, so use the two-digit form: base ${fallback}.` })
  return { input: n.toString(), result: fallback, frames }
}

export const code = [
  'FUNCTION smallestGoodBase(n)',
  '  FOR m FROM the largest digit count DOWN TO 3',
  '    lo ← 2, hi ← n - 1',
  '    WHILE lo ≤ hi',
  '      mid ← (lo + hi) / 2',
  '      total ← 1 + mid + … + mid^(m-1), stop once total > n',
  '      IF total = n THEN RETURN mid',
  '      IF total < n THEN lo ← mid + 1 ELSE hi ← mid - 1',
  '  RETURN n - 1',
]

export const python = `def smallest_good_base(n):
    n = int(n)
    for m in range((n + 1).bit_length() - 1, 2, -1):
        lo, hi = 2, n - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            total, power = 1, 1
            for _ in range(m - 1):
                power *= mid
                total += power
                if total > n:
                    break
            if total == n:
                return str(mid)
            if total < n:
                lo = mid + 1
            else:
                hi = mid - 1
    return str(n - 1)`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 13, 8: 15, 9: 19 }
