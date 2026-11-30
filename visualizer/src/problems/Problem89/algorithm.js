// Binary-reflected Gray code: mirror the codes built so far and set the next bit on the mirrored half.
export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with the single code 0.' },
  { id: 'mirror', label: 'Reflect', description: 'Start a round for the next bit: the existing codes will be mirrored.' },
  { id: 'add', label: 'Add mirrored code', description: 'Append one mirrored code with the new bit set. Mirroring in reverse keeps neighbours one bit apart.' },
  { id: 'done', label: 'Complete', description: 'All 2^n codes are present and each neighbour differs by one bit.' },
]

// Official constraints: 1 <= n <= 16. The walkthrough shows n up to 8 so every code stays readable (visual limit).
export function parseInput(text) {
  const digits = String(text ?? '').trim()
  if (!/^\d+$/.test(digits)) throw new Error('Enter n as a whole number, for example 3.')
  const n = Number(digits)
  if (n < 1 || n > 16) throw new Error('The official range is 1 to 16.')
  if (n > 8) throw new Error('Visual limit: the walkthrough shows n up to 8 (256 codes). The official range is 1 to 16.')
  return n
}

function popcount(x) {
  let count = 0
  for (let v = x; v; v &= v - 1) count++
  return count
}

export function buildTrace(n) {
  const result = [0]
  const frames = []
  let bit = -1
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, n, bit,
    result: [...result],
    added: null,
    source: null,
    why: null,
    compare: null,
    ...extra,
  })

  push('init', 2, 'Start with the single code 0.', { why: `For n = ${n}, the list starts with 0, which is already a valid code.` })
  for (bit = 0; bit < n; bit++) {
    const before = result.length
    push('mirror', 3, `Round ${bit + 1}: mirror the ${result.length} codes and set bit ${bit} on the copies.`,
      { why: `Round ${bit + 1} doubles the list from ${before} to ${before * 2} codes, one copy per existing code.` })
    for (const value of [...result].reverse()) {
      const added = value | (1 << bit)
      result.push(added)
      push('add', 5, `Mirror ${value} and set bit ${bit}: add ${added}.`,
        {
          added, source: value,
          why: `${added} differs from ${value} only in bit ${bit}, so it is one step from its source.`,
          compare: { left: { label: 'Bits that differ', value: popcount(added ^ value) }, right: { label: 'Allowed', value: 1 }, op: '=', verdict: 'Exactly one bit differs, so this neighbour is a valid step.' },
        })
    }
  }
  push('done', 6, `Done. ${result.length} codes: [${result.join(', ')}].`,
    { why: `All ${result.length} codes for n = ${n} are present, and each neighbour differs by one bit.` })
  return { input: n, result: [...result], frames }
}

export const code = [
  'FUNCTION grayCode(n)',
  '  result ← [0]',
  '  FOR bit ← 0 TO n − 1',
  '    FOR EACH value IN reverse copy of result',
  '      APPEND value + 2^bit TO result',
  '  RETURN result',
]

export const python = `def gray_code(n):
    result = [0]
    for bit in range(n):
        for value in result[::-1]:
            result.append(value | (1 << bit))
    return result`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
