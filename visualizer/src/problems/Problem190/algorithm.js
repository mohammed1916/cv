// Reverse Bits: mirror the 32 bits of an unsigned integer.
// The preset and old visual use the full 32-bit unsigned range (0 to 4294967295).
// The local archive text describes a narrower range; that conflict is unresolved and is reported.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with result 0 and the 32 bits of n.' },
  { id: 'take-bit', label: 'Take low bit', description: 'Read the lowest bit of n and append it to the right end of result.' },
  { id: 'shift', label: 'Shift n', description: 'Move n right by one bit so the next lower bit becomes the lowest.' },
  { id: 'done', label: 'Complete', description: 'After 32 steps every bit of n sits at its mirrored position.' },
]

export const code = [
  'FUNCTION reverseBits(n)',
  '  result ← 0',
  '  FOR i FROM 0 TO 31',
  '    result ← (result << 1) OR (n AND 1)',
  '    n ← n >>> 1 (unsigned shift)',
  '  RETURN result',
]

export const python = `def reverse_bits(n):
    result = 0
    for _ in range(32):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result`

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
  let result = 0
  const snap = fields => frames.push({ n: remaining, result, i: -1, bit: null, ...fields })

  snap({ phase: 'init', activeLine: 2, message: `Start: n = ${bits32(remaining)}, result = 0.` })
  for (let i = 0; i < 32; i++) {
    const bit = remaining & 1
    result = ((result << 1) | bit) >>> 0
    snap({ phase: 'take-bit', activeLine: 4, i, bit, message: `i=${i}: lowest bit of n is ${bit}; append it, result is now ${bits32(result)}.` })
    remaining = remaining >>> 1
    snap({ phase: 'shift', activeLine: 5, i, bit, message: `Shift n right: n = ${bits32(remaining)}.` })
  }
  snap({ phase: 'done', activeLine: 6, i: 31, result, message: `Done. Result ${result}.` })
  return { input: n, result, frames }
}
