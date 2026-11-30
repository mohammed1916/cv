// Number of 1 Bits: n AND (n - 1) clears the lowest set bit, so count how many clears reach zero.
// The preset and old visual use the full 32-bit unsigned range (0 to 4294967295).
// The local archive text describes a narrower range (1 to 2^31 - 1); that conflict is unresolved and is reported.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with count 0 and the full value of n.' },
  { id: 'clear', label: 'Clear lowest bit', description: 'n AND (n - 1) removes the lowest set bit. Its position is shown.' },
  { id: 'count', label: 'Count one', description: 'Each cleared bit is one set bit that has been counted.' },
  { id: 'done', label: 'Complete', description: 'When n reaches zero, count holds the number of one bits.' },
]

export const code = [
  'FUNCTION hammingWeight(n)',
  '  count ← 0',
  '  WHILE n ≠ 0',
  '    n ← n AND (n − 1)   (clears the lowest set bit)',
  '    count ← count + 1',
  '  RETURN count',
]

export const python = `def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }

const bits32 = value => (value >>> 0).toString(2).padStart(32, '0')

export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('n must be a whole number written in decimal.')
  const n = Number(digits)
  if (n > 4294967295) throw new Error('n must fit in 32 unsigned bits (0 to 4294967295).')
  return n
}

export function buildTrace(n) {
  const frames = []
  let remaining = n >>> 0
  let count = 0
  frames.push({ phase: 'init', activeLine: 2, n: remaining, before: null, cleared: -1, count,
    why: `We clear the lowest set bit and repeat until n becomes zero. Here n = ${remaining} (${bits32(remaining)}) and count starts at 0.`,
    compare: null, message: `Start: n = ${bits32(remaining)}, count = 0.` })
  while (remaining !== 0) {
    const before = remaining
    const lowest = remaining & -remaining
    const cleared = 31 - Math.clz32(lowest)
    remaining = (remaining & (remaining - 1)) >>> 0
    frames.push({
      phase: 'clear', activeLine: 4, n: remaining, before, cleared, count,
      why: `The lowest set bit is at position ${cleared}. n AND (n - 1) clears it, so n drops from ${before} to ${remaining}.`,
      compare: { left: { label: 'n before', value: before }, right: { label: 'n after', value: remaining }, op: '>', verdict: 'Clearing a set bit lowers n, so the loop moves toward zero.' },
      message: `Clear bit ${cleared}: ${bits32(before)} → ${bits32(remaining)}.`,
    })
    count += 1
    frames.push({ phase: 'count', activeLine: 5, n: remaining, before, cleared, count,
      why: `One set bit was removed, so count goes from ${count - 1} to ${count}.`,
      compare: null, message: `count = ${count}.` })
  }
  frames.push({ phase: 'done', activeLine: 6, n: remaining, before: null, cleared: -1, count, result: count,
    why: `The loop stops here because n is now 0, so the while test n ≠ 0 is false and no set bits are left. The count is ${count}.`,
    compare: { left: { label: 'n', value: remaining }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'The loop stops, so count is the number of set bits.' },
    message: `Done. ${count} set bit(s).` })
  return { input: n, result: count, frames }
}
