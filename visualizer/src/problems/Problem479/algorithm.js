// Scan palindromes from the largest downward. The first one with two n-digit factors is the answer.
export const phases = [
  { id: 'init', label: 'Set the factor range', description: 'Factors are n-digit numbers, so they lie in [10^(n-1), 10^n − 1].' },
  { id: 'candidate', label: 'Next palindrome', description: 'Build a 2n-digit palindrome from the next left half, scanning the left half downward. Palindromes shrink as the half shrinks.' },
  { id: 'search', label: 'Search for a factor', description: 'Try divisors d from the top of the range downward while d × d ≥ p. Stop once d would be below √p, since the smaller factor is then covered.' },
  { id: 'found', label: 'Answer found', description: 'A divisor d divides p and p / d also has n digits. Because palindromes were scanned from the top, this p is the largest.' },
  { id: 'done', label: 'No palindrome', description: 'No palindrome has two n-digit factors. This cannot happen for n ≥ 2.' },
]

// Official constraint: 1 <= n <= 8 (local-reference/leetcode/raw/largest-palindrome-product.json).
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('n must be a whole number.')
  const n = Number(trimmed)
  if (n < 1 || n > 8) throw new Error('n must satisfy 1 <= n <= 8.')
  return n
}

// Returns the answer as a decimal string, so values above 2^53 stay exact.
export function buildTrace(n) {
  const frames = []
  const push = fields => frames.push({ n, hi: null, lo: null, h: null, p: null, d: null, stoppedAt: null, tries: 0, factor: null, other: null, result: null, ...fields })

  if (n === 1) {
    // One-digit factors: 1 × 9 = 9 is the largest palindrome. The two-digit palindrome scan does not apply to n = 1.
    push({ phase: 'found', activeLine: 2, result: '9', factor: '9', other: '1', message: 'One-digit factors: the largest palindrome is 9 = 1 × 9.' })
    return { input: n, result: '9', frames }
  }

  const hi = 10n ** BigInt(n) - 1n
  const lo = 10n ** BigInt(n - 1)
  push({ phase: 'init', activeLine: 3, hi: hi.toString(), lo: lo.toString(), message: `Factors have ${n} digits: range [${lo}, ${hi}].` })

  for (let h = hi; h >= lo; h--) {
    const leftHalf = h.toString()
    const p = BigInt(leftHalf + [...leftHalf].reverse().join(''))
    push({ phase: 'candidate', activeLine: 6, h: leftHalf, p: p.toString(), hi: hi.toString(), lo: lo.toString(), message: `Left half ${leftHalf} gives palindrome ${p}.` })

    let d = hi
    let tries = 0
    let factor = null
    while (d * d >= p) {
      tries++
      if (p % d === 0n) {
        factor = d
        break
      }
      d--
    }
    const stoppedAt = factor === null ? d.toString() : factor.toString()
    push({ phase: 'search', activeLine: 7, h: leftHalf, p: p.toString(), hi: hi.toString(), lo: lo.toString(),
      d: stoppedAt, stoppedAt, tries, factor: factor === null ? null : factor.toString(),
      other: factor === null ? null : (p / factor).toString(),
      message: factor === null
        ? `No divisor d with d × d ≥ ${p} divides it after ${tries} tries.`
        : `${factor} divides ${p}, and ${p / factor} is also ${n} digits.` })

    if (factor !== null) {
      push({ phase: 'found', activeLine: 8, h: leftHalf, p: p.toString(), hi: hi.toString(), lo: lo.toString(),
        d: factor.toString(), factor: factor.toString(), other: (p / factor).toString(), tries, result: p.toString(),
        message: `Largest palindrome: ${factor} × ${p / factor} = ${p}.` })
      return { input: n, result: p.toString(), frames }
    }
  }

  push({ phase: 'done', activeLine: 9, hi: hi.toString(), lo: lo.toString(), result: '-1', message: 'No palindrome has two n-digit factors (-1).' })
  return { input: n, result: '-1', frames }
}

export const code = [
  'FUNCTION largestPalindrome(n)',
  '  IF n = 1 THEN RETURN 9',
  '  hi ← 10^n − 1',
  '  lo ← 10^(n − 1)',
  '  FOR h FROM hi DOWN TO lo DO',
  '    p ← h followed by reverse(h)',
  '    FOR d FROM hi DOWN WHILE d × d ≥ p DO',
  '      IF p mod d = 0 THEN RETURN p',
  '  RETURN −1',
]

export const python = `def largest_palindrome(n):
    if n == 1:
        return 9
    hi = 10 ** n - 1
    lo = 10 ** (n - 1)
    for h in range(hi, lo - 1, -1):
        p = int(str(h) + str(h)[::-1])
        d = hi
        while d * d >= p:
            if p % d == 0:
                return p
            d -= 1
    return -1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 9, 8: 10, 9: 13 }
