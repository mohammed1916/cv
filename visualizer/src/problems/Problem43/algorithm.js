// Grade-school multiplication on digit arrays. Each digit pair writes its product into the
// two result cells at i + j and i + j + 1; carries move to the left cell, then leading zeros
// are removed.
export const MAX_FRAMES = 6000

export const phases = [
  { id: 'zero', label: 'Zero check', description: 'If either factor is "0", the product is "0".' },
  { id: 'setup', label: 'Setup', description: 'Create m + n zero cells, because a product of m and n digits has at most m + n digits.' },
  { id: 'outer', label: 'Outer digit', description: 'Take the next digit of num1, starting from the right.' },
  { id: 'inner', label: 'Inner digit', description: 'Take the next digit of num2, starting from the right.' },
  { id: 'multiply', label: 'Multiply', description: 'Multiply the two digits.' },
  { id: 'positions', label: 'Target cells', description: 'The product belongs to the cells i + j and i + j + 1.' },
  { id: 'add', label: 'Add', description: 'Add the product to the value already in the lower cell.' },
  { id: 'write', label: 'Write digit', description: 'Keep the ones digit in the lower cell.' },
  { id: 'carry', label: 'Carry', description: 'Move the tens part into the cell to the left.' },
  { id: 'trim', label: 'Trim zeros', description: 'Remove leading zeros, keeping at least one digit.' },
  { id: 'done', label: 'Complete', description: 'Return the cells as a string.' },
]

// Input text: two non-negative integers as strings, for example 70839, 4067.
// Official limits: 1 to 200 digits each, digits only, no leading zero except the number 0.
export function parseInput(text) {
  const match = String(text ?? '').trim().match(/^"?(\d+)"?\s*,\s*"?(\d+)"?$/)
  if (!match) throw new Error('Use two digit strings separated by a comma, for example 70839, 4067.')
  const [num1, num2] = [match[1], match[2]]
  for (const value of [num1, num2]) {
    if (value.length < 1 || value.length > 200) throw new Error('Each number must have between 1 and 200 digits.')
    if (value.length > 1 && value[0] === '0') throw new Error('No leading zeros, except for the number 0 itself.')
  }
  return [num1, num2]
}

export function buildTrace([num1, num2]) {
  const frames = []
  // Spoken reason for each pseudocode line.
  const WHY = {
    2: 'A zero factor makes the whole product zero, so that case returns at once.',
    3: 'The lengths set how many result cells are needed, since the product has at most m plus n digits.',
    4: 'Every result cell starts at zero before any partial product is added.',
    5: 'Each digit of num1 multiplies every digit of num2, so the outer loop walks num1 from the right.',
    6: 'Pair this digit of num2 with the current digit of num1.',
    7: 'Digit products are the building blocks of long multiplication.',
    8: 'Digits i and j land in cells i + j and i + j + 1, so those cells receive the product.',
    9: 'The product is added to the value already waiting in the lower cell.',
    10: 'Only the ones digit stays in the lower cell; the rest moves left.',
    11: 'The tens part of the total belongs to the cell on the left.',
    12: 'Leading zeros are not part of the number, so they are removed.',
    13: 'The cells now hold the product digits in order, so they become the string answer.',
  }
  const push = fields => {
    if (frames.length >= MAX_FRAMES) {
      throw new Error(`Visual trace limit: more than ${MAX_FRAMES} steps. Try shorter numbers.`)
    }
    frames.push({ i: -1, j: -1, p1: -1, p2: -1, product: null, total: null, why: WHY[fields.activeLine] ?? null, compare: null, ...fields, result: [...result] })
  }
  const result = []

  if (num1 === '0' || num2 === '0') {
    const zeroFactor = num1 === '0' ? num1 : num2
    push({ phase: 'zero', activeLine: 2, message: 'One factor is 0, so the product is "0".', compare: { left: { label: 'Factor', value: zeroFactor }, right: { label: 'Zero', value: '0' }, op: '=', verdict: 'Zero, so the product is zero.' } })
    push({ phase: 'done', activeLine: 13, message: 'Return "0".' })
    return { input: [num1, num2], result: '0', frames }
  }

  const m = num1.length
  const n = num2.length
  push({ phase: 'zero', activeLine: 2, message: 'Neither factor is 0; continue.', compare: { left: { label: 'First factor', value: num1 }, right: { label: 'Zero', value: '0' }, op: '≠', verdict: 'Not zero, so keep going.' } })
  for (let k = 0; k < m + n; k++) result.push(0)
  push({ phase: 'setup', activeLine: 3, message: `m = ${m} digits, n = ${n} digits.` })
  push({ phase: 'setup', activeLine: 4, message: `Create ${m + n} zero cells.` })

  for (let i = m - 1; i >= 0; i--) {
    push({ phase: 'outer', i, activeLine: 5, message: `Digit num1[${i}] = ${num1[i]}.` })
    for (let j = n - 1; j >= 0; j--) {
      push({ phase: 'inner', i, j, activeLine: 6, message: `Digit num2[${j}] = ${num2[j]}.` })
      const product = Number(num1[i]) * Number(num2[j])
      push({ phase: 'multiply', i, j, product, activeLine: 7, message: `${num1[i]} × ${num2[j]} = ${product}.` })
      const p1 = i + j
      const p2 = i + j + 1
      push({ phase: 'positions', i, j, p1, p2, product, activeLine: 8, message: `Target cells: result[${p1}] (tens) and result[${p2}] (ones).` })
      const total = product + result[p2]
      push({ phase: 'add', i, j, p1, p2, product, total, activeLine: 9, message: `total = ${product} + result[${p2}] = ${total}.` })
      result[p2] = total % 10
      push({ phase: 'write', i, j, p1, p2, product, total, activeLine: 10, message: `result[${p2}] = ${total % 10}.` })
      result[p1] += Math.floor(total / 10)
      push({ phase: 'carry', i, j, p1, p2, product, total, activeLine: 11, message: `result[${p1}] gains the carry ${Math.floor(total / 10)}.` })
    }
  }

  let start = 0
  while (start < result.length - 1 && result[start] === 0) start++
  push({ phase: 'trim', activeLine: 12, compare: { left: { label: `Cell ${start}`, value: result[start] }, right: { label: 'Zero', value: 0 }, op: result[start] === 0 ? '=' : '≠', verdict: result[start] === 0 ? 'Zero, so keep trimming only if more cells follow.' : 'Not zero, so this is the first digit of the answer.' }, message: `Leading zeros removed: the answer starts at cell ${start}.` })
  const text = result.slice(start).join('')
  push({ phase: 'done', activeLine: 13, message: `Return "${text}".` })
  return { input: [num1, num2], result: text, frames }
}

export const code = [
  'FUNCTION multiply(num1, num2)',
  '  IF num1 = "0" OR num2 = "0" THEN RETURN "0"',
  '  m ← length(num1), n ← length(num2)',
  '  result ← array of m + n zeros',
  '  FOR i FROM m − 1 DOWN TO 0',
  '    FOR j FROM n − 1 DOWN TO 0',
  '      product ← num1[i] × num2[j]',
  '      p1 ← i + j, p2 ← i + j + 1',
  '      total ← product + result[p2]',
  '      result[p2] ← total mod 10',
  '      result[p1] ← result[p1] + total div 10',
  '  strip leading zeros from result',
  '  RETURN result as a string',
]

export const python = `def multiply(num1, num2):
    if num1 == "0" or num2 == "0":
        return "0"
    m, n = len(num1), len(num2)
    result = [0] * (m + n)
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            product = int(num1[i]) * int(num2[j])
            p1, p2 = i + j, i + j + 1
            total = product + result[p2]
            result[p2] = total % 10
            result[p1] += total // 10
    start = 0
    while start < len(result) - 1 and result[start] == 0:
        start += 1
    return "".join(str(d) for d in result[start:])`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 16 }
