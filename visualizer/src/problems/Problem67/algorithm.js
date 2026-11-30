// Add two binary strings from their least significant bits. Each column adds two bits
// (or 0 past the end of a string) and the carry, emits the low bit and keeps the high bit.
export const phases = [
  { id: 'init', label: 'Start', description: 'Point at the last bit of each string, with carry 0 and an empty result.' },
  { id: 'check_loop', label: 'Loop test', description: 'Continue while either pointer is inside its string or a carry remains.' },
  { id: 'get_vals', label: 'Read bits', description: 'Read the bit under each pointer, using 0 past the start of a string.' },
  { id: 'sum', label: 'Add column', description: 'Add the two bits and the carry-in.' },
  { id: 'append', label: 'Emit bit', description: 'Emit total mod 2 for this column and carry total div 2 to the next.' },
  { id: 'advance', label: 'Move left', description: 'Move both pointers one position toward the front.' },
  { id: 'done', label: 'Result', description: 'Read the emitted bits from most significant to least significant.' },
]

// Official constraints: 1 <= length <= 10^4, each string is only '0' or '1', and no leading
// zeros except the single digit 0.
export function parseInput(text) {
  const parts = String(text ?? '').trim().split(/\s+/)
  if (parts.length !== 2) throw new Error('Enter two binary strings separated by a space, for example "101 11".')
  const [a, b] = parts
  for (const [name, value] of [['a', a], ['b', b]]) {
    if (value.length < 1 || value.length > 10000) throw new Error(`${name} must have between 1 and 10000 bits.`)
    if (!/^[01]+$/.test(value)) throw new Error(`${name} may contain only the characters 0 and 1.`)
    if (value.length > 1 && value[0] === '0') throw new Error(`${name} must not have a leading zero.`)
  }
  return { a, b }
}

export function buildTrace({ a, b }) {
  const frames = []
  let i = a.length - 1
  let j = b.length - 1
  let carry = 0
  let bits = [] // least significant first while building; reversed for the result text
  const text = () => [...bits].reverse().join('')
  const push = fields => frames.push({ i, j, carry, bitA: null, bitB: null, total: null, result: text(), done: false, why: null, compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'Addition starts from the least significant bits, so both pointers begin at the right ends.', message: `Start at the last bits: i = ${i}, j = ${j}, carry = 0.` })

  while (i >= 0 || j >= 0 || carry === 1) {
    push({ phase: 'check_loop', activeLine: 3, why: `i = ${i} and j = ${j} show whether a string still has bits to read, and carry = ${carry} shows whether a leftover carry must still be written.`,
      compare: { left: { label: 'Pointer i', value: i }, right: { label: 'Start', value: -1 }, op: '>=', verdict: i >= 0 ? 'i is inside a, so keep adding columns.' : 'Past the start of a; other conditions decide.' },
      message:`Loop test: i = ${i} or j = ${j} is inside a string, or carry = ${carry}.` })
    const bitA = i >= 0 ? Number(a[i]) : 0
    const bitB = j >= 0 ? Number(b[j]) : 0
    push({ phase: 'get_vals', activeLine: 4, bitA, bitB,
      why: i >= 0 && j >= 0 ? `Both pointers are inside their strings, so bits ${bitA} and ${bitB} are read directly.` : `At least one pointer is past the start (i = ${i}, j = ${j}), so that missing bit counts as 0 and the shorter string still lines up.`,
      message: `Read a[${i}] = ${bitA} and b[${j}] = ${bitB} (0 when past the start).` })
    const total = bitA + bitB + carry
    push({ phase: 'sum', activeLine: 5, bitA, bitB, total,
      why: `The carry of ${carry} from the column to the right is added to ${bitA} + ${bitB}, giving ${total}.`,
      message: `${bitA} + ${bitB} + carry ${carry} = ${total}.` })
    bits = [...bits, String(total % 2)]
    push({ phase: 'append', activeLine: 6, bitA, bitB, total, why: `${total} mod 2 = ${total % 2}, so this position's digit is ${total % 2}.`, message: `Emit ${total % 2} as the low bit of this column.` })
    carry = Math.floor(total / 2)
    push({ phase: 'append', activeLine: 7, bitA, bitB, total,
      why: `${total} div 2 = ${carry}, so ${carry === 1 ? 'a carry of 1 moves to the column on the left' : 'no carry moves to the column on the left'}.`,
      compare: { left: { label: 'Column total', value: total }, right: { label: 'Base', value: 2 }, op: '>=', verdict: total >= 2 ? 'At least 2, so a carry of 1 moves left.' : 'Under 2, so the carry is 0.' },
      message: `The new carry is ${carry}.` })
    i -= 1
    j -= 1
    push({ phase: 'advance', activeLine: 8, why: `This column is finished, so both pointers step left to i = ${i} and j = ${j} for the next column.`, message: `Move left: i = ${i}, j = ${j}.` })
  }

  const result = text()
  push({ phase: 'done', activeLine: 9, done: true, result, why: `Bits were emitted least significant first, so reading them backwards gives "${result}".`, message: `Done: the sum is "${result}".` })
  return { input: { a, b }, result, frames }
}

export const code = [
  'FUNCTION addBinary(a, b)',
  '  i ← length(a) - 1; j ← length(b) - 1; carry ← 0; bits ← empty list',
  '  WHILE i ≥ 0 OR j ≥ 0 OR carry = 1',
  '    bitA ← a[i] if i ≥ 0 else 0; bitB ← b[j] if j ≥ 0 else 0',
  '    total ← bitA + bitB + carry',
  '    APPEND total mod 2 TO bits (low bit first)',
  '    carry ← total div 2',
  '    i ← i - 1; j ← j - 1',
  '  RETURN bits reversed, as a string',
]

export const python = `def add_binary(a: str, b: str) -> str:
    i, j, carry = len(a) - 1, len(b) - 1, 0
    bits = []
    while i >= 0 or j >= 0 or carry == 1:
        bit_a = int(a[i]) if i >= 0 else 0
        bit_b = int(b[j]) if j >= 0 else 0
        total = bit_a + bit_b + carry
        bits.append(str(total % 2))
        carry = total // 2
        i -= 1
        j -= 1
    return ''.join(reversed(bits))`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10, 9: 12 }
