// Three bit checks: n must be positive, have exactly one set bit (a power of two), and
// that bit must sit at an even index (bit 0, 2, 4, ...). The mask 0x55555555 has ones at
// the even positions, so an AND with it is non-zero only for an even-index single bit.

export const phases = [
  { id: 'init', label: 'Start', description: 'Show n in binary. A power of four is a power of two whose single set bit is at an even index.' },
  { id: 'check-positive', label: 'Positive?', description: 'Zero and negative numbers are never powers of four.' },
  { id: 'result', label: 'Verdict', description: 'A failed check returns False right away; the last check gives the final answer.' },
  { id: 'check-pot', label: 'One bit?', description: 'n AND (n - 1) clears the lowest set bit, so it is zero only when n has exactly one set bit.' },
  { id: 'check-even', label: 'Even index?', description: 'AND with 0x55555555 keeps only even-index bit positions. A non-zero result means the set bit is at an even index.' },
]

// Input is a single integer in text, such as 1024 or -16.
// Official constraint (verified against local-reference/leetcode/raw/power-of-four.json): -2^31 <= n <= 2^31 - 1.
export const MIN_N = -(2 ** 31)
export const MAX_N = 2 ** 31 - 1

export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^-?\d+$/.test(trimmed)) throw new Error('Input must be a single integer such as 1024.')
  const n = Number(trimmed)
  if (n < MIN_N || n > MAX_N) throw new Error('n must be between -2^31 and 2^31 - 1.')
  return n
}

// Binary display for a 32-bit two's-complement view, grouped to 8 bits for readability.
function bits32(n) {
  return (n >>> 0).toString(2).padStart(32, '0')
}

export function buildTrace(n) {
  const frames = []
  const common = {
    n,
    bits: bits32(n),
    mask: 0x55555555,
    maskBits: bits32(0x55555555),
    lowBitCleared: null,
    andResult: null,
    evenHit: null,
    verdict: null,
  }
  const emit = fields => frames.push({ ...common, ...fields })

  emit({ phase: 'init', activeLine: 1, why: `We run three bit checks in order and stop at the first one that fails. The question is whether ${n} is positive, has one set bit, and has that bit at an even index.`, message: `n = ${n}. A power of four is a power of two whose single set bit sits at an even index.` })

  if (n <= 0) {
    emit({ phase: 'check-positive', activeLine: 2, compare: { left: { label: 'n', value: n }, right: { label: 'Zero', value: 0 }, op: '<=', verdict: 'Not positive, so n cannot be a power of four.' }, why: `n is ${n}, which is not above zero. Powers of four are always at least 1, so this check fails.`, message: `${n} is not positive.` })
    emit({ phase: 'result', activeLine: 3, verdict: false, compare: null, why: `The check stops here because ${n} is not positive. The verdict is False and no bit checks are needed.`, message: `Verdict: ${n} is not a power of four.` })
    return { input: n, result: false, frames }
  }
  emit({ phase: 'check-positive', activeLine: 2, compare: { left: { label: 'n', value: n }, right: { label: 'Zero', value: 0 }, op: '>', verdict: 'Positive, so the bit checks can run.' }, why: `n is ${n}, which is above zero, so it passes this check and the bit checks run next.`, message: `${n} is positive, so keep checking.` })

  const lowBitCleared = n & (n - 1)
  if (lowBitCleared !== 0) {
    emit({ phase: 'check-pot', activeLine: 5, lowBitCleared, andResult: lowBitCleared, compare: { left: { label: 'n AND (n − 1)', value: lowBitCleared }, right: { label: 'Zero', value: 0 }, op: '≠', verdict: 'Not zero, so more than one bit is set.' }, why: `Clearing the lowest set bit of ${n} leaves ${lowBitCleared}, which is not zero. So ${n} has at least two set bits and cannot be a power of two.`, message: `n AND (n - 1) = ${lowBitCleared} is not zero, so n has more than one set bit.` })
    emit({ phase: 'result', activeLine: 6, verdict: false, lowBitCleared, andResult: lowBitCleared, compare: null, why: `The check stops here because ${n} is not a power of two, so it cannot be a power of four. The verdict is False.`, message: `Verdict: ${n} is not a power of four (not a power of two).` })
    return { input: n, result: false, frames }
  }
  emit({ phase: 'check-pot', activeLine: 5, lowBitCleared, andResult: 0, compare: { left: { label: 'n AND (n − 1)', value: 0 }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Zero, so exactly one bit is set.' }, why: `Clearing the lowest set bit of ${n} leaves 0. So ${n} has exactly one set bit and is a power of two.`, message: `n AND (n - 1) = 0, so n is a power of two.` })

  const evenHit = n & 0x55555555
  const verdict = evenHit !== 0
  emit({
    phase: 'check-even', activeLine: 9, lowBitCleared, andResult: evenHit, evenHit: verdict,
    compare: { left: { label: 'n AND 0x55555555', value: evenHit }, right: { label: 'Zero', value: 0 }, op: verdict ? '≠' : '=', verdict: verdict ? 'Non-zero, so the set bit is at an even index.' : 'Zero, so the set bit is at an odd index.' },
    why: verdict
      ? `The mask 0x55555555 keeps the even-index bit positions. ${n} keeps a bit there, so its single set bit is at an even index.`
      : `The mask 0x55555555 keeps the even-index bit positions. ${n} keeps none of them, so its single set bit is at an odd index.`,
    message: verdict
      ? `n AND 0x55555555 = ${evenHit} is not zero, so the set bit is at an even index.`
      : `n AND 0x55555555 = 0, so the set bit is at an odd index (a power of two, not four).`,
  })
  emit({
    phase: 'result', activeLine: 9, lowBitCleared, andResult: evenHit, evenHit: verdict, verdict,
    compare: null,
    why: verdict
      ? `The last check passed, so the final answer is True: ${n} is a power of four.`
      : `The last check failed, so the final answer is False: ${n} is a power of two but not a power of four.`,
    message: `Verdict: ${n} ${verdict ? 'is' : 'is not'} a power of four.`,
  })
  return { input: n, result: verdict, frames }
}

// One pseudocode line per Python line, so frame line numbers match both views.
export const code = [
  'FUNCTION isPowerOfFour(n)',
  '  IF n ≤ 0 THEN',
  '    RETURN False',
  '  // power of two: exactly one bit is set',
  '  IF n AND (n − 1) ≠ 0 THEN',
  '    RETURN False',
  '  // the single set bit must sit at an even index',
  '  // mask 0x55555555 keeps the even-index bit positions',
  '  RETURN (n AND 0x55555555) ≠ 0',
]

export const python = `def is_power_of_four(n):
    if n <= 0:
        return False
    # power of two: exactly one bit is set
    if n & (n - 1) != 0:
        return False
    # the single set bit must sit at an even index
    # mask 0x55555555 keeps the even-index bit positions
    return (n & 0x55555555) != 0`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
