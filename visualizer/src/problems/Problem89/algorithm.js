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

export function buildTrace(n) {
  const result = [0]
  const frames = []
  let bit = -1
  const whyFor = {
    2: 'Gray code starts from the single code 0, which is already valid.',
    3: 'Each new bit doubles the list by reflecting the existing codes.',
    5: 'Setting the new bit on a mirrored code keeps it one bit away from its source.',
    6: 'Every round is finished, so the list holds all codes in Gray order.',
  }
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, n, bit,
    result: [...result],
    added: null,
    source: null,
    why: whyFor[activeLine],
    compare: null,
    ...extra,
  })

  push('init', 2, 'Start with the single code 0.')
  for (bit = 0; bit < n; bit++) {
    push('mirror', 3, `Round ${bit + 1}: mirror the ${result.length} codes and set bit ${bit} on the copies.`)
    for (const value of [...result].reverse()) {
      const added = value | (1 << bit)
      result.push(added)
      push('add', 5, `Mirror ${value} and set bit ${bit}: add ${added}.`, { added, source: value })
    }
  }
  push('done', 6, `Done. ${result.length} codes: [${result.join(', ')}].`)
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
