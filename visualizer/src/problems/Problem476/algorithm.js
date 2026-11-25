// Build the all-ones mask over the significant bits of num, then XOR it with num.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty mask and the lowest bit value, 1.' },
  { id: 'check', label: 'Compare with num', description: 'Keep going while the current bit value is at most num, so it still lies within the significant bits of num.' },
  { id: 'mark', label: 'Mark bit', description: 'OR the current bit into the mask, so the mask grows into all ones over the significant bits.' },
  { id: 'shift', label: 'Next bit', description: 'Double the bit value to move one position to the left.' },
  { id: 'answer', label: 'Complement', description: 'XOR the all-ones mask with num. Each significant bit flips and no leading zero is touched.' },
]

// Official constraint: 1 <= num < 2^31 (local-reference/leetcode/raw/number-complement.json).
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('num must be a whole number written in decimal.')
  const num = Number(trimmed)
  if (num < 1 || num > 2 ** 31 - 1) throw new Error('num must satisfy 1 <= num < 2^31.')
  return num
}

export function buildTrace(num) {
  const binary = num.toString(2)
  const frames = []
  let mask = 0
  let bit = 1
  const push = fields => frames.push({ num, binary, mask, bit, complement: null, ...fields })

  push({ phase: 'init', activeLine: 2, message: `Start with mask 0 and bit 1 for num=${num} (binary ${binary}).` })
  for (;;) {
    const inside = bit <= num
    push({ phase: 'check', activeLine: 4, message: inside
      ? `${bit} <= ${num}, so bit ${bit} lies within the significant bits.`
      : `${bit} > ${num}: every significant bit is covered.` })
    if (!inside) break
    mask = mask | bit
    push({ phase: 'mark', activeLine: 5, message: `mask |= ${bit}, so mask is now ${mask.toString(2)}.` })
    bit = bit * 2
    push({ phase: 'shift', activeLine: 6, message: `bit doubles to ${bit}.` })
  }

  const complement = mask ^ num
  push({ phase: 'answer', activeLine: 7, complement, message: `${mask.toString(2)} XOR ${binary} = ${complement.toString(2)}, so the complement is ${complement}.` })
  return { input: num, result: complement, frames }
}

export const code = [
  'FUNCTION findComplement(num)',
  '  mask ← 0',
  '  bit ← 1',
  '  WHILE bit ≤ num DO',
  '    mask ← mask OR bit',
  '    bit ← bit × 2',
  '  RETURN mask XOR num',
]

export const python = `def find_complement(num):
    mask = 0
    bit = 1
    while bit <= num:
        mask = mask | bit
        bit = bit * 2
    return mask ^ num`

// Pseudocode line -> Python line. The two forms have the same structure.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
