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

  push({ phase: 'init', activeLine: 1, message: `Find the smallest base k ≥ 2 in which ${n} is written only with 1 digits.` })
  const maxDigits = (n + 1n).toString(2).length - 1

  for (let m = maxDigits; m >= 3; m--) {
    push({ phase: 'digits', activeLine: 2, m, message: `Try digit count m = ${m}.` })
    let lo = 2n
    let hi = n - 1n
    push({ phase: 'digits', activeLine: 3, m, lo: str(lo), hi: str(hi), message: `Search bases from ${lo} to ${hi}.` })
    while (lo <= hi) {
      const mid = (lo + hi) / 2n
      push({ phase: 'probe', activeLine: 5, m, lo: str(lo), hi: str(hi), mid: str(mid), message: `Probe the middle base ${mid}.` })
      const total = allOnesValue(mid, m, n)
      const verdict = total === n ? 'equal' : total < n ? 'less' : 'greater'
      const exceeded = total > n ? ' (partial sum already above n)' : ''
      push({ phase: 'probe', activeLine: 6, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict,
        message: `1 + ${mid} + … = ${total}${exceeded}, compared with ${n}.` })
      if (total === n) {
        push({ phase: 'found', activeLine: 7, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict, result: str(mid),
          message: `${n} is ${mid} written as ${m} ones, so base ${mid} is good.` })
        return { input: n.toString(), result: mid.toString(), frames }
      }
      if (total < n) {
        lo = mid + 1n
        push({ phase: 'lower', activeLine: 8, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict,
          message: `Too small: the lower bound becomes ${lo}.` })
      } else {
        hi = mid - 1n
        push({ phase: 'upper', activeLine: 8, m, lo: str(lo), hi: str(hi), mid: str(mid), total: str(total), digits: digitsOf(n, mid), verdict,
          message: `Too large: the upper bound becomes ${hi}.` })
      }
    }
  }

  const fallback = (n - 1n).toString()
  push({ phase: 'fallback', activeLine: 9, result: fallback, message: `No longer all-ones form fits, so use the two-digit form: base ${fallback}.` })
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
