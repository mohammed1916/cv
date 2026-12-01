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
    push({ phase: 'found', activeLine: 2, result: '9', factor: '9', other: '1', why: 'With one-digit factors the largest product is 1 times 9, so the palindrome scan does not apply here.', message: 'One-digit factors: the largest palindrome is 9 = 1 × 9.' })
    return { input: n, result: '9', frames }
  }

  const hi = 10n ** BigInt(n) - 1n
  const lo = 10n ** BigInt(n - 1)
  push({ phase: 'init', activeLine: 3, hi: hi.toString(), lo: lo.toString(), why: `Both factors must have ${n} digits, so they lie between ${lo} and ${hi}. Palindromes are then scanned from the largest downward.`, message: `Factors have ${n} digits: range [${lo}, ${hi}].` })

  for (let h = hi; h >= lo; h--) {
    const leftHalf = h.toString()
    const p = BigInt(leftHalf + [...leftHalf].reverse().join(''))
    push({ phase: 'candidate', activeLine: 6, h: leftHalf, p: p.toString(), hi: hi.toString(), lo: lo.toString(), why: `Mirror the left half ${leftHalf} to build the palindrome ${p}. Scanning the halves downward makes each palindrome smaller than the last.`, message: `Left half ${leftHalf} gives palindrome ${p}.` })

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
    push({ phase: 'search', activeLine: 7, why: factor === null ? `The inner loop stops here because d × d is below ${p}. Any factor pair has a larger factor of at least √${p}, and that range has already been tried.` : `${factor} divides ${p}, so the loop stops at d = ${factor}. The other factor ${p / factor} is also ${n} digits.`, compare: { left: { label: 'd × d', value: (d * d).toString() }, right: { label: 'p', value: p.toString() }, op: factor === null ? '<' : '>=', verdict: factor === null ? 'The divisor range is exhausted for this p.' : 'Still in range, and d divides p.' }, h: leftHalf, p: p.toString(), hi: hi.toString(), lo: lo.toString(),
      d: stoppedAt, stoppedAt, tries, factor: factor === null ? null : factor.toString(),
      other: factor === null ? null : (p / factor).toString(),
      message: factor === null
        ? `No divisor d with d × d ≥ ${p} divides it after ${tries} tries.`
        : `${factor} divides ${p}, and ${p / factor} is also ${n} digits.` })

    if (factor !== null) {
      push({ phase: 'found', activeLine: 8, why: `The palindrome ${p} has a factor pair with both factors ${n} digits. Palindromes were scanned from the largest, so this is the answer and the loop returns here.`, h: leftHalf, p: p.toString(), hi: hi.toString(), lo: lo.toString(),
        d: factor.toString(), factor: factor.toString(), other: (p / factor).toString(), tries, result: p.toString(),
        message: `Largest palindrome: ${factor} × ${p / factor} = ${p}.` })
      return { input: n, result: p.toString(), frames }
    }
  }

  push({ phase: 'done', activeLine: 9, why: 'The loop stops here because every palindrome in range has been checked and none has two n-digit factors.', hi: hi.toString(), lo: lo.toString(), result: '-1', message: 'No palindrome has two n-digit factors (-1).' })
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
